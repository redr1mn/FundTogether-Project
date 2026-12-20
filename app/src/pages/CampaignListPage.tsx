// Every campaign, newest first, each as one ledger card that opens the campaign.
import type { ReactNode } from 'react'
import { SYMBOL, labelOf } from '../lib/chain'
import type { Ctx } from '../lib/context'
import { CampaignState, MilestoneState, timeLeft, usdc, type Campaign } from '../lib/data'
import { categoryLabel, urgent } from '../lib/display'
import { campaignStatus } from '../lib/status'
import { Chip, StatusChip } from '../components/Chip'
import { Icon } from '../components/Icon'
import { Meter } from '../components/Meters'

export function CampaignListPage({ ctx }: { ctx: Ctx }) {
  const { snap } = ctx
  if (snap.campaigns.length === 0) {
    return (
      <div className="empty">
        <h1 className="sr-only">Campaign</h1>
        <div className="card">
          <h2 className="card-title">Chưa có campaign nào</h2>
          <p>Tiền tài trợ nằm trong escrow và chỉ được chi theo từng milestone, sau khi tòa Judge có đủ phiếu PASS.</p>
          <a className="btn btn-primary" href="#create">
            Tạo campaign đầu tiên
          </a>
        </div>
      </div>
    )
  }
  return (
    <>
      <header className="page-head">
        <div className="page-head-main">
          <p className="eyebrow">Tài trợ có nghiệm thu</p>
          <h1 className="t-display">Campaign</h1>
          <p className="lede">
            Tiền tài trợ nằm trong escrow và chỉ được chi theo từng milestone, sau khi tòa Judge bốc ngẫu nhiên đủ
            phiếu PASS.
          </p>
        </div>
        <div className="page-actions">
          <a className="btn btn-primary" href="#create">
            <Icon name="plus" size={16} />
            Tạo campaign
          </a>
        </div>
      </header>
      <ul className="card-grid">
        {[...snap.campaigns].reverse().map((c) => (
          <li key={String(c.id)}>
            <CampaignCard campaign={c} now={snap.now} />
          </li>
        ))}
      </ul>
    </>
  )
}

function CampaignCard({ campaign: c, now }: { campaign: Campaign; now: bigint }) {
  const paid = c.milestones.filter((m) => m.state === MilestoneState.PAID).length
  const total = c.milestones.length
  const staging = c.roundWindow > 0n
  const funding = c.state === CampaignState.FUNDING
  // While raising, the bar follows the open round's target; afterwards, the milestones paid.
  const target = funding && staging ? c.milestones[c.current].budget : c.goal
  const raised = funding && staging ? c.roundRaised : c.raised

  let figure: ReactNode
  let aside: ReactNode
  if (funding) {
    figure = (
      <span className="amount">
        {usdc(raised)} <span className="den">/ {usdc(target)} {SYMBOL}</span>
      </span>
    )
    aside = <Chip tone={urgent(now, c.fundingDeadline) ? 'rose' : 'neutral'}>{timeLeft(now, c.fundingDeadline)}</Chip>
  } else if (c.state === CampaignState.REFUNDING) {
    figure = (
      <span className="amount">
        Quỹ hoàn {usdc(c.refundPool)} <span className="den">{SYMBOL}</span>
      </span>
    )
    aside = (
      <span className="meta tabular">
        {paid}/{total} milestone đã trả
      </span>
    )
  } else {
    figure = (
      <span className="amount">
        {paid}/{total} <span className="den">milestone đã trả</span>
      </span>
    )
    aside = c.state === CampaignState.COMPLETED ? <span className="meta">Đã nghiệm thu toàn bộ</span> : null
  }

  return (
    <a className="card campaign-card" href={`#c/${c.id}`}>
      <div className="chip-row">
        <StatusChip status={campaignStatus(c)} />
        <Chip>{categoryLabel(c.terms.category)}</Chip>
      </div>
      <h2 className="card-title clamp-2">{c.terms.title}</h2>
      {c.terms.summary && <p className="t-body-sm clamp-2 summary">{c.terms.summary}</p>}
      {c.state !== CampaignState.REFUNDING && (
        <Meter
          value={funding ? raised : BigInt(paid)}
          max={funding ? target : BigInt(total)}
          label={funding ? `${usdc(raised)} trên ${usdc(target)} ${SYMBOL}` : `${paid} trên ${total} milestone đã trả`}
        />
      )}
      <div className="campaign-foot">
        {figure}
        {aside}
      </div>
      <div className="card-meta tabular">
        <span>#{String(c.id)}</span>
        <span aria-hidden="true">·</span>
        <span>{labelOf(c.creator)}</span>
        <span aria-hidden="true">·</span>
        <span>Tòa {c.courtSize} Judge</span>
        <span aria-hidden="true">·</span>
        <span>{staging ? 'Gọi vốn theo milestone' : 'Gọi vốn một lần'}</span>
      </div>
    </a>
  )
}
