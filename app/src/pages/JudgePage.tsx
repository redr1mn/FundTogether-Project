// The Judge's desk: their stake, the seat they hold, and the cases still drawing seats.
import { useState } from 'react'
import { keccak256, toBytes } from 'viem'
import { SYMBOL, abis, addresses, ensureAllowance, labelOf, publicClient, send, voteSalt } from '../lib/chain'
import type { Ctx } from '../lib/context'
import { CaseState, Vote, parseUsdc, timeLeft, usdc, type Case } from '../lib/data'
import { courtLabel, indexLabel, timeSpan, urgent } from '../lib/display'
import { revealOpen } from '../lib/status'
import { Chip } from '../components/Chip'
import { CourtCard } from '../components/Court'
import { Criteria, EvidenceView } from '../components/Evidence'
import { Metric } from '../components/Meters'

export function JudgePage({ ctx }: { ctx: Ctx }) {
  const { snap, me, busy, run } = ctx
  const [amount, setAmount] = useState('')
  const held = snap.cases.find((c) => c.id === snap.me.seatedCase)
  const seat = held && held.state === CaseState.SEATED ? held : undefined
  const waiting = snap.cases.filter((c) => c.state === CaseState.DRAWING && snap.now < c.drawDeadline)
  let value = 0n
  try {
    value = parseUsdc(amount)
  } catch {
    // Left at zero; the buttons below stay disabled.
  }
  const available = snap.me.stake - snap.me.locked

  const stake = () =>
    run(async () => {
      await ensureAllowance(me, 'court', value)
      await send(me, { to: 'court', fn: 'stake', args: [value] })
      setAmount('')
    }, 'Đã nạp tiền cọc.')

  return (
    <>
      <header className="page-head">
        <div className="page-head-main">
          <p className="eyebrow">Tòa phán quyết</p>
          <h1 className="t-display">Judge</h1>
          <p className="lede">
            Ai cũng làm Judge được bằng cách nạp tiền cọc. Mỗi ghế một phiếu, bỏ kín kèm lý do; Judge nhận phí khi
            phiếu của mình được tính.
          </p>
        </div>
      </header>

      <div className="section-eyebrow">
        <p className="eyebrow">Cọc của bạn</p>
      </div>
      <div className="overview-grid">
        <section className="card stack" aria-labelledby="stake-title">
          <div className="card-head">
            <h2 className="card-title" id="stake-title">
              Nạp và rút cọc
            </h2>
          </div>
          <p>
            Mỗi vụ xét yêu cầu mỗi ghế cọc {Number(snap.stakeRateBps) / 100}% ngân sách của milestone, tối thiểu{' '}
            {usdc(snap.stakeFloor)} {SYMBOL}. Cọc nhiều hơn chỉ giúp bạn đủ điều kiện cho vụ lớn hơn: mỗi ví vẫn một
            vé, mỗi ghế vẫn một phiếu.
            {snap.stakeMaturity > 0n &&
              ` Tiền cọc phải nằm yên ${timeSpan(snap.stakeMaturity)} trước khi vụ xét mở thì mới được tính; nạp thêm sẽ tính lại từ đầu.`}
          </p>
          <form
            className="btn-row"
            onSubmit={(event) => {
              event.preventDefault()
              stake()
            }}
          >
            <div className="field grow">
              <label className="field-label" htmlFor="stake-amount">
                Số {SYMBOL}
              </label>
              <div className="input-unit">
                <input
                  id="stake-amount"
                  className="input input-usdc"
                  inputMode="decimal"
                  autoComplete="off"
                  value={amount}
                  aria-invalid={amount !== '' && value === 0n}
                  onChange={(e) => setAmount(e.target.value)}
                />
                <span className="unit">{SYMBOL}</span>
              </div>
            </div>
            <button className="btn btn-primary" disabled={busy || value === 0n}>
              Nạp cọc
            </button>
            <button
              className="btn btn-secondary"
              disabled={busy || value === 0n || value > available || held !== undefined}
              onClick={() =>
                run(async () => {
                  await send(me, { to: 'court', fn: 'unstake', args: [value] })
                  setAmount('')
                }, 'Tiền cọc đã về ví.')
              }
            >
              Rút cọc
            </button>
            {snap.me.courtBalance > 0n && (
              <button
                className="btn btn-secondary"
                disabled={busy}
                onClick={() => run(() => send(me, { to: 'court', fn: 'withdraw' }), 'Đã rút về ví.')}
              >
                Rút {usdc(snap.me.courtBalance)} {SYMBOL} phí
              </button>
            )}
          </form>
          <p className="muted t-body-sm">
            {held
              ? `Bạn đang giữ ghế ở tòa #${String(held.id)}; tiền cọc bị khóa cho tới khi vụ đó kết thúc. `
              : ''}
            Judge nhận cùng một mức phí dù bỏ phiếu PASS hay FAIL và dù thuộc đa số hay thiểu số. Đã nhận ghế mà
            không reveal thì mất phần cọc của vụ đó.
          </p>
        </section>
        <section className="card" aria-labelledby="stake-figures-title">
          <div className="card-head">
            <h2 className="card-title" id="stake-figures-title">
              Số liệu về cọc của bạn
            </h2>
          </div>
          <div className="escrow-metrics">
            <Metric label="Ví đang đặt cọc làm Judge" value={String(snap.judgeCount)} />
            <Metric
              label={`${SYMBOL} tiền cọc của bạn`}
              value={usdc(snap.me.stake)}
              note={snap.me.locked > 0n ? `${usdc(snap.me.locked)} đang bị giữ chờ hạn kháng cáo` : undefined}
            />
            <Metric label={`${SYMBOL} phí bạn có thể rút`} value={usdc(snap.me.courtBalance)} />
          </div>
        </section>
      </div>

      {/* Keyed by case and account: the draft reason must start from this Judge's own stored text. */}
      {seat && <Seat key={`${String(seat.id)}-${me}`} ctx={ctx} c={seat} />}

      {waiting.length > 0 && (
        <>
          <div className="section-eyebrow">
            <p className="eyebrow">Vụ xét đang nhận ghế</p>
          </div>
          <div className="stack">
            {waiting.map((c) => {
              const campaign = snap.campaigns.find((x) => x.id === c.campaignId)
              const info = campaign?.terms.milestones[Number(c.milestoneId)]
              return (
                <div key={String(c.id)} className="case-slot">
                  <p className="t-body-sm">
                    <a className="textlink" href={`#c/${c.campaignId}`}>
                      {campaign?.terms.title ?? `Campaign #${String(c.campaignId)}`}
                    </a>
                    {info && <span className="muted"> · milestone {indexLabel(Number(c.milestoneId))}: {info.title}</span>}
                  </p>
                  <CourtCard ctx={ctx} c={c} />
                </div>
              )
            })}
          </div>
        </>
      )}
    </>
  )
}

/** The case this Judge sits on: what to check, then commit and reveal. */
function Seat({ ctx, c }: { ctx: Ctx; c: Case }) {
  const { snap, me, busy, run } = ctx
  const campaign = snap.campaigns.find((x) => x.id === c.campaignId)
  if (!campaign) return null
  const index = Number(c.milestoneId)
  const info = campaign.terms.milestones[index]
  const submission = campaign.submissions.filter((s) => s.milestoneId === index).at(-1)
  const mySeat = c.judges.indexOf(me)
  const committed = BigInt(c.commitments[mySeat]) !== 0n
  const revealed = c.votes[mySeat] !== Vote.NONE
  const canReveal = revealOpen(c, snap.now)
  const reserve = mySeat >= c.size
  const commitOpen = snap.now < c.commitDeadline
  const revealLive = canReveal && snap.now < c.revealDeadline
  // The reasons are fixed at commit: their hash is part of the commitment. They are kept in
  // this browser so the reveal can send the very same text.
  const reasonKey = `ft-reason-${addresses.court}-${c.id}-${me}`
  const [reason, setReason] = useState(() => {
    try {
      return localStorage.getItem(reasonKey) ?? ''
    } catch {
      return ''
    }
  })
  const hashVote = (vote: number, salt: `0x${string}`, text: string) =>
    publicClient.readContract({
      address: addresses.court,
      abi: abis.court,
      functionName: 'hashVote',
      args: [c.id, me, vote, salt, keccak256(toBytes(text))],
    })

  const commit = (vote: number) =>
    run(async () => {
      const text = reason.trim()
      const salt = await voteSalt(c.id, me)
      try {
        localStorage.setItem(reasonKey, text)
      } catch {
        // Without storage the Judge must type the same text again at reveal.
      }
      await send(me, { to: 'court', fn: 'commit', args: [c.id, await hashVote(vote, salt, text)] })
    }, 'Đã commit. Phiếu và lý do của bạn được giữ kín cho tới lúc reveal.')

  // The vote is not stored anywhere: it is whichever choice reproduces the commitment.
  const reveal = () =>
    run(async () => {
      const text = reason.trim()
      const salt = await voteSalt(c.id, me)
      for (const vote of [Vote.PASS, Vote.FAIL]) {
        if ((await hashVote(vote, salt, text)) === c.commitments[mySeat]) {
          await send(me, { to: 'court', fn: 'reveal', args: [c.id, vote, salt, text] })
          return
        }
      }
      throw new Error(
        'Lý do này hoặc ví này không khớp với phiếu đã commit. Hãy dùng đúng ví và đúng nguyên văn lý do đã ghi lúc commit.',
      )
    }, 'Đã reveal.')

  const deadline = committed ? c.revealDeadline : c.commitDeadline

  return (
    <>
      <div className="section-eyebrow">
        <p className="eyebrow">Vụ xét của bạn</p>
      </div>
      <div className="ml2-grid">
        <div className="ml2-left">
          <section className="card stack" aria-labelledby="seat-check-title">
            <div className="card-head">
              <div>
                <h2 className="card-title" id="seat-check-title">
                  Đối chiếu bằng chứng với tiêu chí
                </h2>
                <p className="card-sub">Mở từng đường dẫn và đối chiếu với từng tiêu chí. PASS khi mọi tiêu chí đều đạt.</p>
              </div>
            </div>
            <div>
              <p className="subhead">Tiêu chí nghiệm thu</p>
              <Criteria items={info?.criteria ?? []} />
            </div>
            <div>
              <p className="subhead">Bằng chứng của creator</p>
              {submission ? (
                <EvidenceView evidence={submission.evidence} />
              ) : (
                <p className="meta t-body-sm">Chưa có bản nộp nào.</p>
              )}
            </div>
          </section>

          <CourtCard ctx={ctx} c={c} />

          <section className="card stack" aria-labelledby="vote-title">
            <div className="card-head">
              <h2 className="card-title" id="vote-title">
                Phiếu của bạn
              </h2>
              <Chip
                tone={revealed ? 'mint' : !committed && !commitOpen ? 'rose' : 'cream'}
                dot={!revealed}
              >
                {revealed ? 'Đã reveal' : committed ? 'Chờ reveal' : commitOpen ? 'Đang mở commit' : 'Đã hết hạn commit'}
              </Chip>
            </div>

            {!committed && commitOpen && (
              <>
                <div className="field">
                  <label className="field-label" htmlFor="vote-reason">
                    Lý do cho phiếu của bạn (ghi theo từng tiêu chí; giữ kín tới lúc reveal, rồi công khai)
                  </label>
                  <textarea
                    id="vote-reason"
                    className="textarea"
                    rows={3}
                    value={reason}
                    onChange={(e) => setReason(e.target.value)}
                    placeholder="Ví dụ: Tiêu chí 1 đạt (tag v1.0.0 có trên repo). Tiêu chí 2 không đạt: CI của tag báo đỏ."
                  />
                  <p className="field-hint tabular">Hạn commit: {timeLeft(snap.now, c.commitDeadline)}</p>
                </div>
                <div className="btn-row">
                  <button className="btn btn-primary" disabled={busy || !reason.trim()} onClick={() => commit(Vote.PASS)}>
                    Commit PASS
                  </button>
                  <button className="btn btn-secondary" disabled={busy || !reason.trim()} onClick={() => commit(Vote.FAIL)}>
                    Commit FAIL
                  </button>
                </div>
                <p className="muted t-body-sm">
                  Lý do được khóa cùng phiếu ngay lúc commit, nên không ai chép được lý do của người khác.
                  {c.kind !== 'appeal' &&
                    ' Nếu bạn bỏ phiếu PASS và tòa kháng cáo lật lại phán quyết, bạn mất tiền cọc của vụ này.'}
                </p>
              </>
            )}

            {!committed && !commitOpen && (
              <p className="callout callout-rose">
                {reserve
                  ? 'Đã hết hạn commit. Là ghế dự bị, bạn không buộc phải bỏ phiếu nên không mất cọc.'
                  : 'Bạn đã bỏ lỡ hạn commit và mất phần cọc của vụ này.'}
              </p>
            )}

            {committed && !revealed && !canReveal && (
              <p className="callout">
                Bạn đã commit. Reveal mở khi mọi Judge của tòa đã commit hoặc khi hết hạn commit.
              </p>
            )}

            {committed && !revealed && canReveal && revealLive && (
              <div className="field">
                <label className="field-label" htmlFor="reveal-reason">
                  Lý do đã ghi lúc commit (phải đúng nguyên văn)
                </label>
                <textarea id="reveal-reason" className="textarea" rows={3} value={reason} onChange={(e) => setReason(e.target.value)} />
                <p className="field-hint tabular">Hạn reveal: {timeLeft(snap.now, c.revealDeadline)}</p>
                <button className="btn btn-primary" disabled={busy || !reason.trim()} onClick={reveal}>
                  Reveal phiếu của tôi
                </button>
              </div>
            )}

            {committed && !revealed && canReveal && !revealLive && (
              <p className="callout callout-rose">
                Đã hết hạn reveal. {reserve ? 'Phiếu dự bị không được tính nên bạn không bị phạt.' : 'Phần cọc của vụ này bị mất.'}
              </p>
            )}

            {revealed && <p className="callout callout-mint">Bạn đã reveal. Chờ vụ xét được chốt ở trang campaign.</p>}
          </section>
        </div>

        {/* The carbon anchor of this desk: the seat itself, and what it pays. */}
        <div className="rail">
          <aside className="card card-dark on-dark" aria-labelledby="seat-title">
            <div className="creator-head">
              <span className="avatar" aria-hidden="true">
                {labelOf(me).charAt(0)}
              </span>
              <div>
                <h2 className="creator-name" id="seat-title">
                  Tòa <span className="tabular">#{String(c.id)}</span>
                </h2>
                <p className="creator-role tabular">
                  {courtLabel(c)} · Ghế {mySeat < c.size ? mySeat + 1 : `dự bị ${mySeat - c.size + 1}`}
                </p>
              </div>
            </div>
            <p className="creator-note">
              <a className="textlink" href={`#c/${campaign.id}`}>
                {campaign.terms.title}
              </a>
              <br />
              milestone {indexLabel(index)}
              {info && `: ${info.title}`}
            </p>
            <div className="creator-stake-box">
              <p className="stake-label">Phí nếu tòa ra được phán quyết</p>
              <p className="stake-pill tabular">
                <span className="stake-amount">
                  {usdc(c.fee)} {SYMBOL}
                </span>
                <span className="stake-meta">mỗi phiếu được tính</span>
              </p>
              <div className="stake-rows">
                <DarkRow k="Cọc mỗi ghế" v={`${usdc(c.requiredStake)} ${SYMBOL}`} />
                <DarkRow k="Số ghế của tòa" v={String(c.size)} />
                <DarkRow
                  k={committed ? 'Hạn reveal' : 'Hạn commit'}
                  v={timeLeft(snap.now, deadline)}
                  urgent={urgent(snap.now, deadline)}
                />
              </div>
              {reserve && (
                <p className="creator-note">
                  Bạn là Judge dự bị. Phiếu của bạn chỉ được tính (và được trả phí) khi một ghế chính không bỏ phiếu. Bạn
                  không buộc phải commit; nhưng đã commit thì phải reveal, nếu không sẽ mất tiền cọc của vụ này.
                </p>
              )}
            </div>
          </aside>
        </div>
      </div>
    </>
  )
}

function DarkRow({ k, v, urgent: hurry }: { k: string; v: string; urgent?: boolean }) {
  return (
    <div className="kv-row kv-on-dark">
      <span className="kv-label">{k}</span>
      <span className={`kv-val${hurry ? ' kv-urgent' : ''}`}>{v}</span>
    </div>
  )
}
