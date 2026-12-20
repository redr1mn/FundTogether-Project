// Presentation helpers: Vietnamese labels and number shapes. Protocol math stays in data.ts.
import { formatUnits } from 'viem'
import type { Case } from './data'

export const CATEGORY_LABELS: Record<string, string> = {
  OPEN_SOURCE: 'Mã nguồn mở',
  RESEARCH: 'Nghiên cứu',
  CONTENT: 'Nội dung',
  DESIGN: 'Thiết kế',
  OTHER: 'Khác',
}
export const categoryLabel = (code: string) => CATEGORY_LABELS[code] ?? code

export const COURT_LABELS = { first: 'Tòa', extension: 'Tòa mở rộng', appeal: 'Tòa kháng cáo' } as const
export const courtLabel = (c: Pick<Case, 'kind'>) => COURT_LABELS[c.kind]

export const OUTCOME_LABELS = ['', 'PASS', 'FAIL', 'Vô hiệu'] as const

/** An evidence item's type on chain: what to call it, and the verb on the bar that opens it. */
const EVIDENCE_KINDS: Record<string, { name: string; action: string }> = {
  GIT_COMMIT: { name: 'Commit', action: 'Xem commit' },
  GIT_TAG: { name: 'Tag', action: 'Xem tag' },
  RELEASE_ARTIFACT: { name: 'Bản phát hành', action: 'Xem bản phát hành' },
  DOCUMENT: { name: 'Tài liệu', action: 'Xem tài liệu' },
  MEDIA: { name: 'Tệp media', action: 'Xem media' },
  DATASET: { name: 'Bộ dữ liệu', action: 'Xem dữ liệu' },
  URL: { name: 'Liên kết', action: 'Mở liên kết' },
}
export const evidenceKind = (type: string) => EVIDENCE_KINDS[type] ?? { name: type, action: 'Mở liên kết' }

/** Chain time as a local Vietnamese timestamp. */
export const chainDate = (seconds: bigint) => new Date(Number(seconds) * 1000).toLocaleString('vi-VN')

/** Share of `part` in `total` as a percentage, exact through bigints. */
export const share = (part: bigint, total: bigint) => (total > 0n ? Number((part * 10000n) / total) / 100 : 0)

/** One-based index of a milestone, as the stepper and the bands write it ("Milestone 2"). */
export const indexLabel = (index: number) => String(index + 1)

const DAY = 86400n
/** True while less than a day remains: the point where a countdown turns rose. */
export const urgent = (now: bigint, deadline: bigint) => deadline > now && deadline - now < DAY

/** "3 ngày", "18 giờ": used where a duration is a parameter, not a countdown. */
export const timeSpan = (seconds: bigint) =>
  seconds % DAY === 0n ? `${seconds / DAY} ngày` : `${Math.round(Number(seconds) / 3600)} giờ`

/** Terms and evidence are untrusted on-chain text: only http(s) links ever become clickable. */
export function safeUrl(url: string): string | null {
  try {
    const { protocol } = new URL(url)
    return protocol === 'http:' || protocol === 'https:' ? url : null
  } catch {
    return null
  }
}

/** An amount as typed into a USDC field: "150", "12.5", never "150.000000" nor float noise. */
export function usdcInput(value: bigint): string {
  const [whole, fraction] = formatUnits(value, 6).split('.')
  const trimmed = fraction?.replace(/0+$/, '')
  return trimmed ? `${whole}.${trimmed}` : whole
}
