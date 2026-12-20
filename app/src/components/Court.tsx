// One court: who sits, what each seat has done, and what anyone can still do about it.
import { SYMBOL, labelOf, send, short } from '../lib/chain'
import type { Ctx } from '../lib/context'
import { CaseState, Outcome, claimBlocker, timeLeft, usdc, type Case } from '../lib/data'
import { courtLabel, urgent } from '../lib/display'
import { caseStatus, revealOpen, rulingLabel, seatState } from '../lib/status'
import { Chip, StatusChip, VerdictBadge } from './Chip'

export function CourtCard({ ctx, c }: { ctx: Ctx; c: Case }) {
  const { snap, me, busy, run } = ctx
  const campaign = snap.campaigns.find((x) => x.id === c.campaignId)
  const claiming = c.state === CaseState.DRAWING && snap.now < c.drawDeadline
  const seedFixed = BigInt(c.seed) !== 0n
  const status = caseStatus(c, snap.now)
  const blocker = claiming ? claimBlocker(snap, c, campaign) : null
  const previous = c.excludedCaseId > 0n ? snap.cases.find((x) => x.id === c.excludedCaseId) : undefined
  const relation = !previous
    ? ''
    : previous.outcome === Outcome.VOID
      ? 'lập lại sau'
      : c.kind === 'extension'
        ? 'bổ sung phiếu cho'
        : 'xét lại phán quyết của'
  // The deadline this court is waiting on, if it still is.
  const deadline = claiming
    ? c.drawDeadline
    : c.state === CaseState.SEATED
      ? revealOpen(c, snap.now)
        ? c.revealDeadline
        : c.commitDeadline
      : null
  const verdict = status.verdict
  const badge = verdict ? { kind: verdict.kind, detail: verdictDetail(verdict) } : null
  const meta = [
    c.seats === 0
      ? `${c.size} ghế`
      : `${Math.min(c.seats, c.size)} ghế chính${c.seats > c.size ? ` + ${c.seats - c.size} dự bị` : ''}`,
    `cọc mỗi ghế ${usdc(c.requiredStake)} ${SYMBOL}`,
    verdict && rulingLabel(verdict),
    relation && `${relation} tòa #${String(c.excludedCaseId)}`,
  ].filter(Boolean)

  return (
    <section className="card" aria-labelledby={`court-${c.id}-title`}>
      <div className="card-head">
        <div>
          <h3 className="card-title" id={`court-${c.id}-title`}>
            {courtLabel(c)} <span className="tabular">#{String(c.id)}</span>
            {c.state === CaseState.CLOSED && ' · Kết quả nghiệm thu'}
          </h3>
          <p className="judge-meta tabular">{meta.join(' · ')}</p>
        </div>
        <div className="chip-row">
          {badge && <VerdictBadge kind={badge.kind} detail={badge.detail} />}
          {status.chip && <StatusChip status={status.chip} />}
          {deadline !== null && (
            <Chip tone={urgent(snap.now, deadline) ? 'rose' : 'neutral'}>{timeLeft(snap.now, deadline)}</Chip>
          )}
        </div>
      </div>

      {c.seats > 0 && (
        <ul className="judge-list">
          {c.judges.slice(0, c.seats).map((judge, seat) => {
            const state = seatState(c, seat)
            const mine = judge.toLowerCase() === me.toLowerCase()
            return (
              <li key={judge} className="judge-row">
                <div className="judge-row-top">
                  <span className="judge-id">
                    <span className="vote-num" data-vote={state.vote ?? 'none'} aria-hidden="true">
                      {seat + 1}
                    </span>
                    <span>
                      <span className="sr-only">Ghế {seat + 1}: </span>
                      {labelOf(judge)}
                      <span className="judge-address"> · {short(judge)}</span>
                      {seat >= c.size && <span className="judge-address"> · dự bị</span>}
                      {mine && <span className="judge-address"> · bạn</span>}
                    </span>
                  </span>
                  <span className="judge-stake tabular">
                    <span className={state.lost ? 'kv-urgent' : undefined}>
                      Cọc {usdc(c.requiredStake)} {SYMBOL}
                    </span>
                    {state.vote ? (
                      <VerdictBadge kind={state.vote} />
                    ) : (
                      <span className={state.lost ? 'kv-urgent' : undefined}>{state.text}</span>
                    )}
                  </span>
                </div>
                {state.note && <p className="judge-note">{state.note}</p>}
                {c.reasons[seat] && <blockquote className="judge-quote">“{c.reasons[seat]}”</blockquote>}
              </li>
            )
          })}
        </ul>
      )}

      {c.held && (
        <p className="callout">
          Tiền cọc của các Judge đã bỏ phiếu PASS đang bị giữ cho tới khi hết hạn kháng cáo hoặc tòa kháng cáo phán
          xong.
        </p>
      )}

      {claiming && !seedFixed && (
        <div className="act">
          <button
            type="button"
            className="btn btn-secondary"
            disabled={busy}
            onClick={() => run(() => send(me, { to: 'court', fn: 'fixSeed', args: [c.id] }), 'Đã chốt số ngẫu nhiên của vụ xét.')}
          >
            Chốt số ngẫu nhiên
          </button>
          <span className="act-note">
            Ai cũng bấm được, và nên bấm sớm: số ngẫu nhiên lấy từ block đã mở vụ xét, chain chỉ nhớ nó một thời gian.
          </span>
        </div>
      )}
      {claiming && seedFixed && (
        <div className="act">
          <button
            type="button"
            className="btn btn-primary"
            disabled={busy || blocker !== null}
            onClick={() =>
              run(() => send(me, { to: 'court', fn: 'claimSeat', args: [c.id] }), 'Bạn đang giữ một ghế. Ghế có thể bị vé tốt hơn thay thế cho tới hết hạn.')
            }
          >
            Nhận ghế
          </button>
          <span className="act-note">
            {blocker ??
              `${c.size} vé thấp nhất nhận ghế trước hạn sẽ lập tòa. Vé của mỗi ví là cố định; nhận sớm hay muộn không đổi kết quả.`}
          </span>
        </div>
      )}
    </section>
  )
}

/** PASS votes among the votes a court counted; FAIL votes for a FAIL ruling. */
function verdictDetail(v: { kind: 'pass' | 'fail' | 'void'; pass: number; counted: number }): string | undefined {
  if (v.kind === 'void' || v.counted === 0) return undefined
  return `${v.kind === 'pass' ? v.pass : v.counted - v.pass}/${v.counted}`
}
