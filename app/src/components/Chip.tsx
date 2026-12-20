// Status chip: the one place color is allowed to carry state (DESIGN.md, The Status-Only
// Color Rule). Cream = đang diễn ra, mint = đã qua, rose = cần để ý ngay, neutral = chưa có gì.
import type { HTMLAttributes } from 'react'
import type { Status, Tone, Verdict } from '../lib/status'
import { Icon } from './Icon'

type Props = HTMLAttributes<HTMLSpanElement> & { tone?: Tone; dot?: boolean }

export function Chip({ tone = 'neutral', dot, className, children, ...rest }: Props) {
  return (
    <span className={`chip chip-${tone}${className ? ` ${className}` : ''}`} {...rest}>
      {dot && <i className="chip-dot" aria-hidden="true" />}
      {children}
    </span>
  )
}

/** A status from lib/status, with its optional dot or icon. */
export function StatusChip({ status }: { status: Status }) {
  return (
    <Chip tone={status.tone} dot={status.dot}>
      {status.icon && <Icon name={status.icon} size={12} stroke={1.75} />}
      {status.label}
    </Chip>
  )
}

/** A court's ruling or a Judge's vote: solid green only for the authoritative PASS. `detail` is
 *  the votes behind a ruling, in brackets: "PASS (3/3)". */
export function VerdictBadge({ kind, detail }: { kind: Verdict | 'PASS' | 'FAIL'; detail?: string }) {
  const lower = kind === 'PASS' ? 'pass' : kind === 'FAIL' ? 'fail' : kind
  return <span className={`badge ${lower}-badge`}>{kind === 'void' ? 'Vô hiệu' : kind}{detail && ` (${detail})`}</span>
}
