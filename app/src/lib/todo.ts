// What the connected account can do right now, gathered from the snapshot so the topbar can
// point at it. Every item is an action that already exists on its page; nothing happens here
// but listing. Order: what blocks other people first (settle, seed, seat), then the account's own.
import { SYMBOL, labelOf } from './chain'
import {
  CampaignState,
  CaseState,
  MilestoneState,
  Vote,
  canSettle,
  claimBlocker,
  timeLeft,
  usdc,
  type Snapshot,
} from './data'
import { campaignPath } from './context'
import { urgent } from './display'

export type Todo = { id: string; text: string; where: string; href: string; left?: string; urgent?: boolean }

export function todosFor(snap: Snapshot): Todo[] {
  const me = snap.me.address
  const todos: Todo[] = []
  const campaign = (id: bigint) => snap.campaigns.find((c) => c.id === id)
  const where = (id: bigint) => `#${id} ${campaign(id)?.terms.title ?? 'campaign'}`
  const timing = (deadline: bigint) => ({ left: timeLeft(snap.now, deadline), urgent: urgent(snap.now, deadline) })

  for (const c of snap.campaigns) {
    if (canSettle(c, snap.cases, snap.now))
      todos.push({ id: `settle-${c.id}`, text: 'Chốt bước tiếp theo', where: where(c.id), href: `#${campaignPath(c.id)}` })
    if (
      c.state === CampaignState.REFUNDING &&
      c.myRoundContribution > 0n &&
      c.roundRaised > 0n &&
      !c.myRefundClaimed
    )
      todos.push({
        id: `refund-${c.id}`,
        text: `Nhận lại ${usdc((c.myRoundContribution * c.refundPool) / c.roundRaised)} ${SYMBOL} tiền hoàn`,
        where: where(c.id),
        href: `#${campaignPath(c.id)}`,
      })
    if (c.creator === me) {
      const owed = c.creatorCredited - c.creatorWithdrawn
      if (owed > 0n)
        todos.push({
          id: `creator-${c.id}`,
          text: `Rút ${usdc(owed)} ${SYMBOL} đã được nghiệm thu`,
          where: where(c.id),
          href: `#${campaignPath(c.id)}`,
        })
      const m = c.milestones[c.current]
      if (c.state === CampaignState.ACTIVE && m.state === MilestoneState.AWAITING && snap.now < m.deadline)
        todos.push({
          id: `evidence-${c.id}`,
          text: `Nộp ${m.submissions === 0 ? '' : 'lại '}bằng chứng cho milestone ${c.current + 1}`,
          where: where(c.id),
          href: `#${campaignPath(c.id, c.current)}`,
          ...timing(m.deadline),
        })
    }
  }

  for (const c of snap.cases) {
    if (c.state !== CaseState.DRAWING || snap.now >= c.drawDeadline) continue
    if (BigInt(c.seed) === 0n)
      todos.push({
        id: `seed-${c.id}`,
        text: 'Chốt số ngẫu nhiên để tòa nhận ghế được',
        where: `tòa #${c.id}`,
        href: '#judge',
        ...timing(c.drawDeadline),
      })
    else if (claimBlocker(snap, c, campaign(c.campaignId)) === null)
      todos.push({
        id: `seat-${c.id}`,
        text: 'Nhận ghế',
        where: `tòa #${c.id}`,
        href: '#judge',
        ...timing(c.drawDeadline),
      })
  }

  const held = snap.cases.find((c) => c.id === snap.me.seatedCase)
  const seat = held ? held.judges.indexOf(me) : -1
  if (held && seat >= 0 && held.state === CaseState.SEATED) {
    const committed = BigInt(held.commitments[seat]) !== 0n
    const revealed = held.votes[seat] !== Vote.NONE
    const revealOpen = held.commits === held.seats || snap.now >= held.commitDeadline
    const court = `tòa #${held.id}`
    if (!committed && snap.now < held.commitDeadline)
      todos.push({
        id: `commit-${held.id}`,
        text: 'Commit phiếu kèm lý do',
        where: court,
        href: '#judge',
        ...timing(held.commitDeadline),
      })
    else if (committed && !revealed && revealOpen && snap.now < held.revealDeadline)
      todos.push({
        id: `reveal-${held.id}`,
        text: 'Reveal phiếu đã commit',
        where: court,
        href: '#judge',
        ...timing(held.revealDeadline),
      })
  }

  if (snap.me.bondCredit > 0n) {
    const first = snap.campaigns[0]
    todos.push({
      id: 'bond',
      text: `Rút ${usdc(snap.me.bondCredit)} ${SYMBOL} tiền cược hoặc đặt cọc được trả lại`,
      where: 'ví ' + labelOf(me),
      href: first ? `#${campaignPath(first.id)}` : '#',
    })
  }
  return todos
}
