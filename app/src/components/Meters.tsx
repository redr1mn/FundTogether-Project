// Bars. Every number is tabular and every bar has a text equivalent, so nothing is carried
// by color alone. Text on the colored fills is carbon, not white: white on them is 2.6:1.
import { useRef, type CSSProperties } from 'react'
import { SYMBOL } from '../lib/chain'
import { CampaignState, CourtStage, MilestoneState, usdc, type Campaign } from '../lib/data'
import { share } from '../lib/display'
import { useWidth } from '../lib/hooks'

/** One share of a whole: funding raised so far, votes, and the appeal bond. */
export function Meter({ value, max, label, className }: { value: bigint; max: bigint; label: string; className?: string }) {
  return (
    <progress
      className={`meter tabular${className ? ` ${className}` : ''}`}
      max={10000}
      value={Math.round(share(value, max) * 100)}
      aria-label={label}
    />
  )
}

/** One tile of the metrics strip: a label with its key dot, the figure, and what it counts. */
export function Metric({ label, value, note, dot }: { label: string; value: string; note?: string; dot?: string }) {
  return (
    <div className="metric-item">
      <p className="metric-label">
        {dot && <span className="legend-dot" style={{ '--dot': dot } as CSSProperties} aria-hidden="true" />}
        {label}
      </p>
      <p className="metric-val">{value}</p>
      {note && <p className="metric-note">{note}</p>}
    </div>
  )
}

const SEGMENTS = [
  { kind: 'paid', dot: 'var(--seg-paid)' },
  { kind: 'fee', dot: 'var(--seg-fee)' },
  { kind: 'yours', dot: 'var(--seg-yours)' },
  { kind: 'appeal', dot: 'var(--seg-appeal)' },
  { kind: 'locked', dot: 'var(--seg-locked)' },
] as const
type Kind = (typeof SEGMENTS)[number]['kind']

const NAMES: Record<Kind, string> = {
  paid: 'Đã chi creator',
  fee: 'Phí Judge đã trả',
  yours: 'Bạn đã góp',
  appeal: 'Đang tranh chấp',
  locked: 'Còn khóa',
}

const least = (a: bigint, b: bigint) => (a < b ? a : b)

/**
 * Where the campaign's money is, as a share of everything backers put in (`raised`): the bar
 * with a figure in each segment that has room for one, then the key with the same figures.
 * Paid and fees are what the escrow has credited out. A milestone under appeal holds its
 * whole remaining budget as disputed. Of what is left, the connected account's share is
 * proportional to what it contributed. The locked remainder also absorbs the rounding of the
 * other segments.
 */
export function EscrowBar({ campaign: c }: { campaign: Campaign }) {
  const bar = useRef<HTMLDivElement>(null)
  const barWidth = useWidth(bar)
  const remaining = c.raised - c.creatorCredited - c.judgePaid
  const current = c.state === CampaignState.ACTIVE ? c.milestones[c.current] : undefined
  const underAppeal =
    current && current.state === MilestoneState.IN_REVIEW && current.stage === CourtStage.APPEAL ? current : undefined
  const appeal = underAppeal ? least(underAppeal.budget - underAppeal.fees, remaining) : 0n
  const free = remaining - appeal
  const yours = c.raised > 0n ? (free * c.myContribution) / c.raised : 0n
  const amounts: Record<Kind, bigint> = {
    paid: c.creatorCredited,
    fee: c.judgePaid,
    yours,
    appeal,
    locked: free - yours,
  }
  const width = (kind: Kind) => share(amounts[kind], c.raised)
  // A figure is set in its segment only where the segment is wide enough for it: the 12px
  // figures of Inter are about 7px each, and the label keeps a little air on either side.
  const label = (kind: Kind) => {
    const figure = usdc(amounts[kind])
    const text = kind === 'locked' ? `${figure} ${SYMBOL} khóa` : figure
    return (barWidth * width(kind)) / 100 >= text.length * 7.2 + 16 ? text : ''
  }

  // "Yours" stays in the key at zero: what this account put in is a figure whatever it is.
  const shown = SEGMENTS.filter((s) => s.kind !== 'appeal' || amounts.appeal > 0n)
  const summary = shown
    .map((s) => `${s.kind === 'yours' ? 'Phần của bạn còn trong escrow' : NAMES[s.kind]} ${usdc(amounts[s.kind])}`)
    .join(', ')
  return (
    <>
      <div className="escrow-bar tabular" role="img" aria-label={`Escrow ${usdc(c.raised)} ${SYMBOL}: ${summary}`} ref={bar}>
        {shown.map((s) => (
          <span
            key={s.kind}
            className={`escrow-seg seg-${s.kind}`}
            data-kind={s.kind}
            style={{ width: `${width(s.kind)}%` } as CSSProperties}
          >
            {label(s.kind)}
          </span>
        ))}
      </div>
      <div className="escrow-metrics tabular">
        {shown
          .filter((s) => s.kind !== 'locked')
          .map((s) => (
            <div key={s.kind} className="metric-item">
              <span className="metric-label">
                <span className="legend-dot" style={{ '--dot': s.dot } as CSSProperties} aria-hidden="true" />
                {NAMES[s.kind]}
              </span>
              {/* Over the whole campaign this account put in `myContribution`; its blue segment
                  is that money's share of what is still in the escrow. */}
              <span className="metric-val">
                {usdc(s.kind === 'yours' ? c.myContribution : amounts[s.kind])} {SYMBOL}
              </span>
            </div>
          ))}
      </div>
    </>
  )
}
