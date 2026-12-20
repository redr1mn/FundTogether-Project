// A key–value row with its hairline: the ledger's way of listing facts. `ok` is a figure that
// came out well (mint); `rose` one that needs attention now.
export function KeyValue({ k, v, tone }: { k: string; v: string; tone?: 'ok' | 'rose' }) {
  return (
    <div className="kv-row">
      <span className="kv-label">{k}</span>
      <span className={`kv-val${tone === 'rose' ? ' kv-urgent' : tone === 'ok' ? ' ok' : ''}`}>{v}</span>
    </div>
  )
}
