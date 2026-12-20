// State as a reader sees it: one label and one tone per status, derived only from the snapshot.
// Tones follow DESIGN.md: cream = đang diễn ra, mint = đã qua (PASS, đã nghiệm thu),
// rose = cần để ý ngay (hạn sắp đến, cửa sổ kháng cáo), neutral = chưa tới lượt hoặc không có gì làm.
import {
  CampaignState,
  CaseState,
  MilestoneState,
  Outcome,
  Vote,
  type Campaign,
  type Case,
} from './data'
import { urgent } from './display'

export type Tone = 'neutral' | 'cream' | 'mint' | 'rose'
export type Status = { label: string; tone: Tone; dot?: boolean; icon?: 'check' }
export type Verdict = 'pass' | 'fail' | 'void'

/** Reveal opens once every seat (reserves included) has committed, or when committing closes. */
export const revealOpen = (c: Case, now: bigint) => c.commits === c.seats || now >= c.commitDeadline

/** The deadline a court that has not ruled yet is waiting on, or null once it has closed. */
export function courtDeadline(c: Case, now: bigint): bigint | null {
  if (c.state === CaseState.CLOSED) return null
  if (c.state === CaseState.DRAWING) return c.drawDeadline
  return revealOpen(c, now) ? c.revealDeadline : c.commitDeadline
}

/** A ruling's counted votes in words: "3/3 phiếu PASS", "1/2 phiếu FAIL", "Vô hiệu". */
export function rulingLabel(v: { kind: Verdict; pass: number; counted: number }): string {
  if (v.kind === 'void' || v.counted === 0) return 'Vô hiệu'
  return v.kind === 'pass' ? `${v.pass}/${v.counted} phiếu PASS` : `${v.counted - v.pass}/${v.counted} phiếu FAIL`
}

export function campaignStatus(c: Campaign): Status {
  switch (c.state) {
    case CampaignState.FUNDING:
      return { label: 'Đang gọi vốn', tone: 'cream', dot: true }
    case CampaignState.ACTIVE:
      return { label: 'Đang thực hiện', tone: 'cream', dot: true }
    case CampaignState.COMPLETED:
      return { label: 'Hoàn thành', tone: 'mint', icon: 'check' }
    default:
      return { label: 'Đang hoàn tiền', tone: 'rose' }
  }
}

export function milestoneStatus(c: Campaign, index: number, now: bigint): Status {
  const m = c.milestones[index]
  const isCurrent = c.state === CampaignState.ACTIVE && c.current === index
  if (m.state === MilestoneState.PAID) return { label: 'Đã nghiệm thu', tone: 'mint', icon: 'check' }
  if (!isCurrent) {
    if (c.state === CampaignState.REFUNDING) return { label: 'Đã dừng', tone: 'neutral' }
    if (c.state === CampaignState.FUNDING && c.roundWindow > 0n && c.current === index)
      return { label: 'Đang gọi vốn', tone: 'cream', dot: true }
    return { label: 'Chưa tới lượt', tone: 'neutral' }
  }
  if (m.state === MilestoneState.IN_REVIEW)
    return {
      label: ['Tòa đang xét', 'Phiếu PASS lệch — đang lấy thêm 2 Judge', 'Tòa kháng cáo đang xét'][m.stage],
      tone: 'cream',
      dot: true,
    }
  if (m.state === MilestoneState.APPEALABLE)
    return now < m.deadline
      ? { label: 'PASS tạm thời — trong hạn kháng cáo', tone: 'rose' }
      : { label: 'PASS tạm thời — đã hết hạn kháng cáo', tone: 'cream', dot: true }
  // AWAITING: the creator's turn to submit (or resubmit) evidence.
  const label = m.submissions === 0 ? 'Chờ nộp bằng chứng' : 'Bị FAIL — chờ nộp lại'
  return now >= m.deadline
    ? { label: 'Đã quá hạn nộp', tone: 'rose' }
    : { label, tone: urgent(now, m.deadline) ? 'rose' : 'cream', dot: true }
}

export type CaseStatus = {
  /** Open court: what it is waiting for. */
  chip?: Status
  /** Closed court: the ruling, and PASS votes among the votes it counted. */
  verdict?: { kind: Verdict; pass: number; counted: number }
}

export function caseStatus(c: Case, now: bigint): CaseStatus {
  if (c.state === CaseState.DRAWING) {
    if (now >= c.drawDeadline) return { chip: { label: `Không đủ ${c.size} Judge nhận ghế`, tone: 'neutral' } }
    const reserves = c.seats > c.size ? `, ${c.seats - c.size} dự bị` : ''
    return {
      chip: {
        label: `Đang nhận ghế ${Math.min(c.seats, c.size)}/${c.size}${reserves}`,
        tone: 'cream',
        dot: true,
      },
    }
  }
  if (c.state === CaseState.SEATED) {
    return {
      chip: revealOpen(c, now)
        ? { label: `Đang reveal ${c.reveals}/${c.commits}`, tone: 'cream', dot: true }
        : { label: `Đang commit ${c.commits}/${c.seats} phiếu`, tone: 'cream', dot: true },
    }
  }
  let pass = 0
  let counted = 0
  c.votes.forEach((vote, seat) => {
    if (vote !== Vote.NONE && (c.counted & (1 << seat)) !== 0) {
      counted += 1
      if (vote === Vote.PASS) pass += 1
    }
  })
  return {
    verdict: {
      kind: c.outcome === Outcome.PASS ? 'pass' : c.outcome === Outcome.FAIL ? 'fail' : 'void',
      pass,
      counted,
    },
  }
}

/** One seat of a court: how it voted (once revealed) and what it has done so far. */
/** `lost`: the seat was absent when the court ruled, so its stake for this case is gone (SPEC 15). */
export type SeatState = { vote: 'PASS' | 'FAIL' | null; text: string; note?: string; lost?: boolean }

export function seatState(c: Case, seat: number): SeatState {
  const vote = c.votes[seat]
  const committed = BigInt(c.commitments[seat]) !== 0n
  const full = c.seats >= c.size
  const reserve = seat >= c.size
  const closed = c.state === CaseState.CLOSED
  const uncounted = closed && vote !== Vote.NONE && (c.counted & (1 << seat)) === 0
  if (vote !== Vote.NONE)
    return {
      vote: vote === Vote.PASS ? 'PASS' : 'FAIL',
      text: 'đã reveal',
      note: uncounted
        ? 'không tính: tòa đã đủ phiếu'
        : reserve && closed
          ? 'tính thay cho ghế vắng'
          : undefined,
    }
  if (closed)
    return !full
      ? { vote: null, text: 'đã nhận ghế, tòa không thành' }
      : reserve && !committed
        ? { vote: null, text: 'không bỏ phiếu' }
        : { vote: null, text: 'vắng mặt — mất cọc', lost: true }
  return { vote: null, text: c.state === CaseState.DRAWING ? 'đang giữ ghế' : committed ? 'đã commit' : 'chưa commit' }
}
