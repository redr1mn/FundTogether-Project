// The strip under the topbar. On the local chain it is the time-warp bar (README: "thanh màu
// tối cho phép tua thời gian của chain để vượt qua các hạn chót"); on a public chain it says
// which chain this is and whether the visitor is read-only.
import type { Address } from 'viem'
import { SYMBOL, addresses, advanceTime, chainName, explorer, isLocal, send } from '../lib/chain'
import type { Ctx } from '../lib/context'
import { chainDate } from '../lib/display'
import { Icon } from './Icon'

const WARPS: [string, number][] = [
  ['1 giờ', 3600],
  ['1 ngày', 86400],
  ['7 ngày', 604800],
]

export function ChainBar({
  busy,
  run,
  me,
  time,
  balance,
  wallet,
}: {
  busy: boolean
  run: Ctx['run']
  me: Address
  /** Chain time, once a snapshot has been read. */
  time?: bigint
  /** Wallet balance; shown here on phones, where the pill has no room for it. */
  balance?: string
  /** Public chains only: the connected wallet, or null while read-only. */
  wallet?: Address | null
}) {
  if (!isLocal) {
    return (
      <div className="chainbar public">
        <div className="container chainbar-inner">
          <span>
            <span className="chainbar-tag">{chainName}</span>
            {!wallet && 'bạn đang xem ở chế độ chỉ đọc; kết nối ví để góp, nộp bằng chứng hoặc làm Judge'}
          </span>
          {explorer && (
            <a className="evidence-link-bar" href={`${explorer}/address/${addresses.escrow}`} target="_blank" rel="noreferrer">
              Xem hợp đồng trên explorer <Icon name="arrow-up-right" size={12} />
            </a>
          )}
        </div>
      </div>
    )
  }
  return (
    <div className="chainbar">
      <div className="container chainbar-inner">
        <span>
          <span className="chainbar-tag">Chain local</span>
          Tài khoản thử nghiệm, không có giá trị thật
          {time !== undefined && (
            <>
              {' '}
              · giờ trên chain: <span className="chainbar-time">{chainDate(time)}</span>
            </>
          )}
          {balance !== undefined && (
            <>
              {' '}
              · số dư ví: <span className="chainbar-time">{balance}</span>
            </>
          )}
        </span>
        <span className="chainbar-actions">
          <span className="chainbar-actions-label">Tua thời gian</span>
          {WARPS.map(([label, seconds]) => (
            <button key={label} type="button" className="btn" disabled={busy} onClick={() => run(() => advanceTime(seconds))}>
              +{label}
            </button>
          ))}
          <button
            type="button"
            className="btn"
            disabled={busy}
            onClick={() =>
              run(() => send(me, { to: 'token', fn: 'mint', args: [me, 1000_000000n] }), `Đã nhận 1.000 ${SYMBOL}.`)
            }
          >
            Nhận 1.000 {SYMBOL}
          </button>
        </span>
      </div>
    </div>
  )
}
