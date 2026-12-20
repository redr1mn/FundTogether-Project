// What a milestone must satisfy, and what its creator submitted as proof.
import { Icon } from './Icon'
import type { Evidence } from '../lib/data'
import { evidenceKind, safeUrl } from '../lib/display'

/** `passed`: the milestone's final ruling was PASS, so every criterion was met. Before that
 *  the list stays neutral: SPEC v1.7 has no per-criterion verdict to show. */
export function Criteria({ items, passed }: { items: string[]; passed?: boolean }) {
  if (items.length === 0) return <p className="meta t-body-sm">Campaign này không ghi tiêu chí nghiệm thu.</p>
  return (
    <ul className="checklist">
      {items.map((item, i) => (
        <li key={i} className="checklist-item">
          <span className="checklist-left">
            <Icon name={passed ? 'check-circle' : 'circle'} size={14} className={passed ? 'check-ok' : 'check-wait'} />
            <span>{item}</span>
          </span>
        </li>
      ))}
    </ul>
  )
}

/** The checklist card of a milestone under review. */
export function CriteriaCard({ items, passed }: { items: string[]; passed?: boolean }) {
  const chip = passed ? <span className="chip chip-mint">{items.length} / {items.length} đạt</span> : <span className="chip chip-neutral">{items.length} tiêu chí</span>
  return (
    <section className="card" aria-label="Tiêu chí nghiệm thu">
      <div className="card-head">
        <h3 className="card-title">Tiêu chí nghiệm thu</h3>
        {items.length > 0 && chip}
      </div>
      <Criteria items={items} passed={passed} />
    </section>
  )
}

export function EvidenceView({ evidence }: { evidence: Evidence }) {
  if (!evidence.note && evidence.items.length === 0) return <p className="meta t-body-sm">Không có mục nào.</p>
  return (
    <div className="evidence">
      {evidence.note && <p className="evidence-note">{evidence.note}</p>}
      {evidence.items.length > 0 && (
        <ul className="evidence-list">
          {evidence.items.map((item, i) => {
            const url = safeUrl(item.url)
            const kind = evidenceKind(item.type)
            return (
              <li key={i} className="evidence-row">
                <div className="evidence-info">
                  <div className="evidence-top-line">
                    <span className="evidence-tag">{item.type}</span>
                    <strong>{item.ref || kind.name}</strong>
                    <span className="evidence-hash">{item.url}</span>
                  </div>
                </div>
                {url && (
                  <a className="evidence-link-bar" href={url} target="_blank" rel="noreferrer" aria-label={`${kind.action}: ${url}`}>
                    {kind.action} <Icon name="arrow-up-right" size={12} />
                  </a>
                )}
              </li>
            )
          })}
        </ul>
      )}
    </div>
  )
}

/** One submission, as its creator filed it. `where` names the milestone and the round. */
export function EvidenceCard({
  who,
  where,
  evidence,
  id,
}: {
  who: string
  where: string
  evidence: Evidence
  id: string
}) {
  return (
    <section className="card" aria-labelledby={id}>
      <div className="evidence-head">
        <div className="evidence-author">
          <span className="avatar" aria-hidden="true">
            {who.charAt(0)}
          </span>
          <h3 className="card-title" id={id}>
            Bằng chứng creator đã nộp
          </h3>
        </div>
        <span className="evidence-byline tabular">
          {who} · {where}
        </span>
      </div>
      <EvidenceView evidence={evidence} />
    </section>
  )
}
