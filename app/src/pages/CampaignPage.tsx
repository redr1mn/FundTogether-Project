// The campaign ledger, laid out like the reference sheet: a header, where the money is and who
// is accountable for it, a stepper, then one band per milestone — the one in hand first — with
// its criteria, evidence and courts on the left and the next action on the right.
import { useEffect, useState } from 'react'
import { SYMBOL, ensureAllowance, labelOf, send, short } from '../lib/chain'
import { campaignPath, type Ctx } from '../lib/context'
import {
  CampaignState,
  CaseState,
  CourtStage,
  END_REASONS,
  MilestoneState,
  canSettle,
  parseUsdc,
  timeLeft,
  usdc,
  type Campaign,
  type Case,
  type EvidenceItem,
} from '../lib/data'
import { categoryLabel, indexLabel, safeUrl, timeSpan, urgent, usdcInput } from '../lib/display'
import { jumpTo } from '../lib/hooks'
import { campaignStatus, caseStatus, courtDeadline, milestoneStatus, revealOpen, rulingLabel } from '../lib/status'
import { Chip, StatusChip } from '../components/Chip'
import { CourtCard } from '../components/Court'
import { Criteria, CriteriaCard, EvidenceCard } from '../components/Evidence'
import { Icon, type IconName } from '../components/Icon'
import { KeyValue } from '../components/KeyValue'
import { EscrowBar, Meter } from '../components/Meters'

type Scope = { ctx: Ctx; campaign: Campaign; index: number }

/** The mark a milestone carries in the stepper and above its band: ticked once paid, a clock
 *  while it is the one in hand, an empty circle until then. */
function milestoneIcon(c: Campaign, index: number): IconName {
  if (c.milestones[index].state === MilestoneState.PAID) return 'check-circle'
  const inHand = (c.state === CampaignState.ACTIVE || c.state === CampaignState.FUNDING) && c.current === index
  return inHand ? 'clock' : 'circle'
}

export function CampaignPage({ ctx, campaign, jump }: { ctx: Ctx; campaign: Campaign; jump?: number }) {
  useEffect(() => {
    if (jump !== undefined) jumpTo(`m-${jump}`)
  }, [jump])

  const { snap, me } = ctx
  const isCreator = campaign.creator === me
  const staged = campaign.roundWindow > 0n
  // The milestone in hand opens the ledger, as on the reference sheet; the rest keep their order.
  const active = campaign.state === CampaignState.ACTIVE ? campaign.current : -1
  const order = campaign.milestones.map((_, index) => index).sort((a, b) => Number(b === active) - Number(a === active))
  // Stepper cards scroll to their band and leave the position in the URL, so it can be shared.
  const goTo = (index: number) => {
    jumpTo(`m-${index}`)
    history.replaceState(null, '', `#${campaignPath(campaign.id, index)}`)
  }

  return (
    <>
      <header className="campaign-head">
        <div className="title-row">
          <h1 className="t-display">{campaign.terms.title}</h1>
          <Chip>{categoryLabel(campaign.terms.category)}</Chip>
        </div>
        <div className="chip-row">
          <StatusChip status={campaignStatus(campaign)} />
          <Chip>
            <Icon name="info" size={12} stroke={1.75} />
            {staged ? 'Gọi vốn theo từng milestone' : 'Gọi vốn một lần'}
          </Chip>
          <Chip>
            <Icon name="users" size={12} stroke={1.75} />
            Tòa đầu {campaign.courtSize} Judge (cần {campaign.courtSize} phiếu PASS)
          </Chip>
        </div>
        {campaign.terms.links.length > 0 && (
          <ul className="campaign-links">
            {campaign.terms.links.map((link, i) => (
              <li key={i}>
                {safeUrl(link) ? (
                  <a className="textlink" href={link} target="_blank" rel="noreferrer">
                    {link}
                  </a>
                ) : (
                  link
                )}
              </li>
            ))}
          </ul>
        )}
      </header>

      <div className="section-eyebrow">
        <p className="eyebrow">Tổng quan Escrow &amp; Creator</p>
      </div>
      <div className="overview-grid">
        <Overview ctx={ctx} campaign={campaign} />
        <CreatorCard campaign={campaign} depositBps={snap.depositBps} isCreator={isCreator} />
      </div>

      <nav className="milestone-stepper" aria-label="Tiến trình các milestone">
        {campaign.milestones.map((m, index) => {
          const isActive = active === index
          const status = milestoneStatus(campaign, index, snap.now)
          return (
            <a
              key={index}
              className={`step-card${isActive ? ' is-active' : ''}`}
              href={`#${campaignPath(campaign.id, index)}`}
              aria-current={isActive ? 'step' : undefined}
              onClick={(event) => {
                event.preventDefault()
                goTo(index)
              }}
            >
              <div className="step-top">
                <span className="step-index">
                  <Icon name={milestoneIcon(campaign, index)} size={12} className={`tone-${status.tone}`} />
                  Milestone {indexLabel(index)}
                </span>
                <span className="step-amount tabular">
                  {usdc(m.budget)} {SYMBOL}
                </span>
              </div>
              <div className="step-title clamp-2">{campaign.terms.milestones[index]?.title ?? 'Milestone'}</div>
              <div>
                <StatusChip status={status} />
              </div>
            </a>
          )
        })}
      </nav>

      {order.map((index) => (
        <MilestoneSection key={index} ctx={ctx} campaign={campaign} index={index} />
      ))}

      <p className="footnote">Số liệu đọc trực tiếp từ hợp đồng trên chain; trang tự cập nhật theo từng block.</p>
    </>
  )
}

// ---- overview: the money ---------------------------------------------------------------

function Overview({ ctx, campaign: c }: { ctx: Ctx; campaign: Campaign }) {
  const { snap, me, busy, run } = ctx
  const [amount, setAmount] = useState('')
  const staged = c.roundWindow > 0n
  const funding = c.state === CampaignState.FUNDING
  const refunding = c.state === CampaignState.REFUNDING
  const round = funding && staged ? c.milestones[c.current] : undefined
  const target = round ? round.budget : c.goal
  const raised = round ? c.roundRaised : c.raised
  const fundingOpen = funding && snap.now < c.fundingDeadline
  const forfeitedDeposit = refunding ? c.refundPool - (c.raised - c.creatorCredited - c.judgePaid) : 0n
  const owedToCreator = c.creatorCredited - c.creatorWithdrawn
  const myRefund =
    refunding && c.roundRaised > 0n ? (c.myRoundContribution * c.refundPool) / c.roundRaised : 0n

  const contribute = () =>
    run(async () => {
      const value = parseUsdc(amount)
      await ensureAllowance(me, 'escrow', value)
      await send(me, { to: 'escrow', fn: 'contribute', args: [c.id, value] })
      setAmount('')
    }, 'Đã góp vào escrow.')
  const settle = () => run(() => send(me, { to: 'escrow', fn: 'settle', args: [c.id] }), 'Đã chốt.')

  const head = funding ? (
    fundingOpen ? (
      <Chip tone={urgent(snap.now, c.fundingDeadline) ? 'rose' : 'neutral'}>
        Hạn gọi vốn {timeLeft(snap.now, c.fundingDeadline)}
      </Chip>
    ) : (
      <Chip tone="rose">Đã hết hạn gọi vốn</Chip>
    )
  ) : refunding ? (
    <Chip tone="rose">Đang hoàn tiền</Chip>
  ) : staged ? (
    // Raised one milestone at a time: every round held so far was filled before it closed.
    <Chip tone="mint">
      Đã góp đủ {c.current + 1}/{c.milestones.length} milestone
    </Chip>
  ) : (
    <Chip tone="mint">Đã góp đủ 100%</Chip>
  )
  const caption = round
    ? `Vòng góp cho milestone ${indexLabel(c.current)}`
    : staged && !funding
      ? 'Tổng đã góp của các vòng, trên goal của campaign'
      : ''

  return (
    <section className="card stack escrow-card" aria-labelledby="escrow-title">
      <div className="card-head">
        <div>
          <h2 className="card-title" id="escrow-title">
            Quỹ Escrow
          </h2>
          <p className="card-sub">
            {staged
              ? `Gọi vốn theo từng milestone, ${timeSpan(c.roundWindow)} mỗi vòng: vòng sau mở khi milestone trước đã được nghiệm thu.`
              : 'Tiền được khóa theo hợp đồng, giải ngân theo từng milestone.'}
          </p>
        </div>
        {head}
      </div>

      <div>
        <div className="escrow-total-row tabular">
          <p className="big-value">
            {usdc(raised)} <span className="big-value-muted">/ {usdc(target)} {SYMBOL}</span>
          </p>
          <Chip>Bạn đã góp: {usdc(c.myContribution)} {SYMBOL}</Chip>
        </div>
        {caption && <p className="total-caption">{caption}</p>}
      </div>

      {funding ? <Meter value={raised} max={target} label={`${usdc(raised)} trên ${usdc(target)} ${SYMBOL}`} /> : <EscrowBar campaign={c} />}

      {funding && (
        <p className="muted t-body-sm">
          {staged
            ? 'Đủ thì creator bắt đầu làm milestone này; không đủ thì vòng này hoàn 100% và campaign dừng, các milestone đã nghiệm thu không bị ảnh hưởng.'
            : 'Phải đủ goal thì campaign mới bắt đầu; không đủ thì mọi người nhận lại 100%.'}
        </p>
      )}

      {fundingOpen && (
        <form
          className="stack"
          onSubmit={(event) => {
            event.preventDefault()
            contribute()
          }}
        >
          <div className="field">
            <label className="field-label" htmlFor="contribute-amount">
              Số {SYMBOL} bạn góp
            </label>
            <div className="input-unit">
              <input
                id="contribute-amount"
                className="input input-usdc"
                inputMode="decimal"
                autoComplete="off"
                placeholder={`Còn thiếu ${usdc(c.fundingGap)}`}
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
              />
              <span className="unit">{SYMBOL}</span>
            </div>
            <p className="field-hint tabular">
              Mức góp tối thiểu {usdc(snap.minContribution)} {SYMBOL}.
            </p>
          </div>
          <div className="btn-row">
            <button className="btn btn-primary" disabled={busy || !amount}>
              Góp
            </button>
            <button
              type="button"
              className="btn btn-quiet"
              disabled={busy}
              onClick={() => setAmount(usdcInput(c.fundingGap))}
            >
              Góp đủ phần còn thiếu
            </button>
          </div>
        </form>
      )}

      {funding && !fundingOpen && (
        <>
          <p className="callout callout-cream">
            Đã hết hạn gọi vốn. Chốt để campaign đi tiếp: đủ goal thì bắt đầu, không đủ thì mọi người nhận lại 100%.
            Ai cũng bấm được.
          </p>
          <button className="btn btn-primary" disabled={busy} onClick={settle}>
            Chốt
          </button>
        </>
      )}

      {refunding && (
        <div className="callout callout-rose">
          <p>
            <b>Campaign kết thúc và hoàn tiền.</b> Lý do: {END_REASONS[c.endReason]}. Quỹ hoàn: {usdc(c.refundPool)}{' '}
            {SYMBOL}
            {forfeitedDeposit > 0n && ` (gồm ${usdc(forfeitedDeposit)} ${SYMBOL} tiền đặt cọc của creator bị mất)`}
            {staged &&
              ' (chia cho người đã góp vào vòng của milestone đang dở; tiền các vòng trước đã trả cho milestone đã nghiệm thu)'}
            .
          </p>
          {c.myRoundContribution > 0n &&
            (c.myRefundClaimed ? (
              <p>Bạn đã nhận phần hoàn của mình.</p>
            ) : (
              <button
                className="btn btn-primary"
                disabled={busy}
                onClick={() =>
                  run(() => send(me, { to: 'escrow', fn: 'claimRefund', args: [c.id] }), 'Đã nhận tiền hoàn.')
                }
              >
                Nhận lại {usdc(myRefund)} {SYMBOL}
              </button>
            ))}
        </div>
      )}
      {c.state === CampaignState.COMPLETED && (
        <p className="callout callout-mint">
          <b>Mọi milestone đã được nghiệm thu.</b>
        </p>
      )}

      {(c.creator === me || snap.me.bondCredit > 0n) && (
        <div className="escrow-actions">
          {c.creator === me && (
            <>
              <button
                className="btn btn-primary"
                disabled={busy || owedToCreator === 0n}
                onClick={() =>
                  run(() => send(me, { to: 'escrow', fn: 'withdrawCreator', args: [c.id] }), 'Đã rút về ví.')
                }
              >
                <Icon name="download" size={14} stroke={1.75} />
                Rút tiền chờ nhận
              </button>
              <span className="escrow-note tabular">
                Hiện có {usdc(owedToCreator)} {SYMBOL} chờ rút
              </span>
            </>
          )}
          {snap.me.bondCredit > 0n && (
            <>
              <button
                className="btn btn-secondary"
                disabled={busy}
                onClick={() => run(() => send(me, { to: 'escrow', fn: 'withdrawBond' }), 'Tiền cược đã về ví.')}
              >
                <Icon name="download" size={14} stroke={1.75} />
                Rút tiền được hoàn lại
              </button>
              <span className="escrow-note tabular">
                Hiện có {usdc(snap.me.bondCredit)} {SYMBOL} tiền cược kháng cáo và tiền đặt cọc được trả lại
              </span>
            </>
          )}
        </div>
      )}
    </section>
  )
}

/** The one carbon card of the overview: who holds performance risk, and what they have staked. */
function CreatorCard({
  campaign: c,
  depositBps,
  isCreator,
}: {
  campaign: Campaign
  depositBps: bigint
  isCreator: boolean
}) {
  const name = labelOf(c.creator)
  const heldAt = c.milestones.findIndex((m) => m.deposit > 0n)
  const held = c.milestones.reduce((sum, m) => sum + m.deposit, 0n)
  const next = c.state === CampaignState.ACTIVE ? c.milestones[c.current] : undefined
  const pending = !held && next && next.submissions === 0 ? (next.budget * depositBps) / 10000n : 0n
  const amount = held || pending
  const percent = `${Number(depositBps) / 100}% ngân sách milestone`
  // SPEC 5c: returned in full on a final PASS (and on PROTOCOL_FAIL); forfeited otherwise.
  const forfeited = c.state === CampaignState.REFUNDING && c.refundPool - (c.raised - c.creatorCredited - c.judgePaid) > 0n
  const stakeLabel = held
    ? `Cọc cam kết hiện tại (Milestone ${indexLabel(heldAt)})`
    : pending
      ? `Cọc cam kết cần đặt (Milestone ${indexLabel(c.current)})`
      : 'Tiền đặt cọc của creator'
  const note = held
    ? percent
    : pending
      ? `cần đặt ${percent} khi nộp bằng chứng đầu tiên`
      : c.state === CampaignState.FUNDING
        ? 'chưa cần: đặt cùng bằng chứng đầu tiên'
        : c.state === CampaignState.COMPLETED || !forfeited
          ? 'đã trả lại đủ'
          : 'đã mất, nhập vào quỹ hoàn'

  return (
    <aside className="card card-dark on-dark" aria-labelledby="creator-name">
      <div className="creator-head">
        <span className="avatar" aria-hidden="true">
          {name.charAt(0)}
        </span>
        <div>
          <h2 className="creator-name" id="creator-name">
            {name}
          </h2>
          <p className="creator-role tabular">Creator · {short(c.creator)}</p>
        </div>
        {isCreator && <span className="chip chip-invert">bạn</span>}
      </div>
      <p className="creator-note">
        {c.terms.summary ||
          'Người chịu trách nhiệm giao milestone. Chỉ nhận tiền khi tòa có đủ phiếu PASS và không có kháng cáo nào lật lại.'}
      </p>
      <div className="creator-stake-box">
        <p className="stake-label">{stakeLabel}</p>
        <p className="stake-pill tabular">
          <span className="stake-amount">
            {usdc(amount)} {SYMBOL}
          </span>
          <span className="stake-meta">{note}</span>
        </p>
        <p className="creator-foot">Hoàn lại khi PASS chung cuộc; mất nếu thất bại hoặc bỏ cuộc.</p>
      </div>
    </aside>
  )
}

// ---- one milestone ---------------------------------------------------------------------

function MilestoneSection({ ctx, campaign: c, index }: Scope) {
  const { snap, me } = ctx
  const m = c.milestones[index]
  const info = c.terms.milestones[index]
  const isCurrent = c.state === CampaignState.ACTIVE && c.current === index
  const status = milestoneStatus(c, index, snap.now)
  const awaiting = isCurrent && m.state === MilestoneState.AWAITING
  const before = snap.now < m.deadline
  const cases = snap.cases.filter((x) => x.campaignId === c.id && Number(x.milestoneId) === index)
  const submissions = c.submissions.filter((s) => s.milestoneId === index)
  const court = m.state === MilestoneState.IN_REVIEW ? snap.cases.find((x) => x.id === m.caseId) : undefined
  // The clock this milestone is still running against: its own deadline, or its open court's.
  const deadline =
    m.state === MilestoneState.AWAITING || m.state === MilestoneState.APPEALABLE
      ? snap.now < m.deadline
        ? m.deadline
        : null
      : court
        ? courtDeadline(court, snap.now)
        : null
  const titleId = `m-${index}-title`

  return (
    <section className="milestone-section" id={`m-${index}`} aria-labelledby={titleId}>
      <div className="milestone-band">
        <div className="milestone-band-left">
          <Icon name={milestoneIcon(c, index)} size={16} className={`tone-${status.tone}`} />
          <h2 className="milestone-title" id={titleId} tabIndex={-1} data-jump-heading>
            Milestone {indexLabel(index)}: {info?.title ?? 'Milestone'}
          </h2>
        </div>
        <div className="milestone-band-right tabular">
          <Chip>
            {usdc(m.budget)} {SYMBOL}
            {m.deposit > 0n && ` · Cọc creator ${usdc(m.deposit)} ${SYMBOL} (${Number(snap.depositBps) / 100}%)`}
          </Chip>
          <StatusChip status={status} />
          {deadline !== null && <Chip tone={urgent(snap.now, deadline) ? 'rose' : 'neutral'}>{timeLeft(snap.now, deadline)}</Chip>}
        </div>
      </div>

      {isCurrent ? (
        <div className="ml2-grid">
          <div className="ml2-left">
            <CriteriaCard items={info?.criteria ?? []} />
            {submissions.map((s) => (
              <EvidenceCard
                key={s.submission}
                id={`m-${index}-evidence-${s.submission}`}
                who={labelOf(c.creator)}
                where={submissions.length > 1 ? `ML${indexLabel(index)} · lần nộp ${s.submission}` : `ML${indexLabel(index)}`}
                evidence={s.evidence}
              />
            ))}
            {awaiting && c.creator === me && before && <EvidenceForm ctx={ctx} campaign={c} />}
            {cases.map((x) => (
              <CourtCard key={String(x.id)} ctx={ctx} c={x} />
            ))}
          </div>
          <div className="rail">
            <RailCard ctx={ctx} campaign={c} index={index} />
          </div>
        </div>
      ) : (
        <RestingMilestone ctx={ctx} campaign={c} index={index} />
      )}
    </section>
  )
}

/** A milestone nothing can be done about right now: paid, queued, or stopped. Two compact cards
 *  when there is a record to show, one line when there is only what unlocks it. */
function RestingMilestone({ ctx, campaign: c, index }: Scope) {
  const { snap } = ctx
  const m = c.milestones[index]
  const info = c.terms.milestones[index]
  if (m.state === MilestoneState.PAID) {
    const submissions = c.submissions.filter((s) => s.milestoneId === index)
    // Every court this milestone went through, by kind: the first court of each submission,
    // the extension that settled a split vote, and the appeal.
    const courtsOf = (kind: Case['kind']) =>
      snap.cases.filter((x) => x.campaignId === c.id && Number(x.milestoneId) === index && x.kind === kind)
    const rulings = (kind: Case['kind']) =>
      courtsOf(kind).flatMap((x) => {
        const verdict = caseStatus(x, snap.now).verdict
        return verdict ? [rulingLabel(verdict)] : []
      })
    const first = rulings('first').join(' → ')
    const extended = rulings('extension').join(', ')
    const links = submissions.flatMap((s) => s.evidence.items.map((item) => ({ label: item.type + (item.ref ? ` ${item.ref}` : ''), href: safeUrl(item.url) })))
    return (
      <div className="compact-grid">
        <div className="card">
          <KeyValue k="Giải ngân cho creator" v={`${usdc(m.budget - m.fees)} ${SYMBOL} · Đã chi`} tone="ok" />
          <KeyValue k="Kết quả tòa sơ thẩm" v={[first, extended && `tòa mở rộng ${extended}`].filter(Boolean).join(' · ')} />
          {/* The reference sheet leaves these out; a ledger keeps what was promised. */}
          <div className="kv-row kv-stack">
            <span className="kv-label">Tiêu chí nghiệm thu</span>
            <Criteria items={info?.criteria ?? []} passed />
          </div>
        </div>
        <div className="card">
          <div className="kv-row">
            <span className="kv-label">Bằng chứng công khai</span>
            <span className="evidence-tags">
              {links.length === 0
                ? 'Không có mục nào'
                : links.map((link, i) =>
                    link.href ? (
                      <a key={i} className="evidence-tag" href={link.href} target="_blank" rel="noreferrer">
                        {link.label} <Icon name="arrow-up-right" size={10} />
                      </a>
                    ) : (
                      <span key={i} className="evidence-tag">
                        {link.label}
                      </span>
                    ),
                  )}
            </span>
          </div>
          <KeyValue
            k="Trạng thái kháng cáo"
            v={courtsOf('appeal').length > 0 ? 'Đã xét · giữ nguyên phán quyết' : 'Không có kháng cáo'}
          />
        </div>
      </div>
    )
  }
  if (c.state === CampaignState.REFUNDING)
    return (
      <div className="card">
        <KeyValue k="Trạng thái" v="Campaign đã kết thúc nên milestone này không được thực hiện." />
      </div>
    )
  if (c.state === CampaignState.FUNDING && c.roundWindow > 0n && c.current === index)
    return (
      <div className="card">
        <KeyValue k="Đã góp cho milestone này" v={`${usdc(c.roundRaised)} / ${usdc(m.budget)} ${SYMBOL}`} />
        <KeyValue
          k="Hạn góp"
          v={timeLeft(snap.now, c.fundingDeadline)}
          tone={urgent(snap.now, c.fundingDeadline) ? 'rose' : undefined}
        />
      </div>
    )
  return (
    <div className="card">
      <KeyValue
        k="Điều kiện mở khóa"
        v={index === 0 ? 'Mở sau khi campaign gọi đủ vốn.' : `Tự động mở sau khi Milestone ${indexLabel(index - 1)} được nghiệm thu.`}
      />
    </div>
  )
}

/** The right-hand column of the milestone in hand: the next action, whoever is looking. */
function RailCard(props: Scope) {
  const { campaign: c, index } = props
  const m = c.milestones[index]
  if (m.state === MilestoneState.APPEALABLE) return <AppealCard {...props} />
  if (m.state === MilestoneState.IN_REVIEW) return m.stage === CourtStage.APPEAL ? <AppealCard {...props} /> : <ReviewCard {...props} />
  return <AwaitingCard {...props} />
}

function AwaitingCard({ ctx, campaign: c, index }: Scope) {
  const { snap, me } = ctx
  const m = c.milestones[index]
  // The creator's turn, the first time or again after a FAIL.
  const resubmit = m.submissions > 0
  const late = snap.now >= m.deadline
  const deposit = m.deposit > 0n ? m.deposit : resubmit ? 0n : (m.budget * snap.depositBps) / 10000n
  return (
    <section className="card stack" aria-labelledby={`awaiting-${index}-title`}>
      <div className="card-head">
        <h3 className="card-title" id={`awaiting-${index}-title`}>
          {resubmit ? 'Chờ nộp lại' : 'Chờ bằng chứng'}
        </h3>
        <StatusChip status={milestoneStatus(c, index, snap.now)} />
      </div>
      <div>
        <KeyValue
          k="Hạn nộp"
          v={late ? 'đã hết hạn' : timeLeft(snap.now, m.deadline)}
          tone={late || urgent(snap.now, m.deadline) ? 'rose' : undefined}
        />
        <KeyValue
          k="Đặt cọc kèm bản nộp"
          v={deposit > 0n ? `${usdc(deposit)} ${SYMBOL} (${Number(snap.depositBps) / 100}%)` : 'đã đặt ở bản nộp đầu'}
        />
        <KeyValue k="Số tòa đã xét" v={String(m.courts)} />
      </div>
      {resubmit ? (
        <p className="callout callout-cream">
          Tòa đã phán FAIL. Creator được nộp lại đúng một lần, với đúng tiêu chí và ngân sách như cũ. FAIL lần hai thì
          campaign hoàn tiền.
        </p>
      ) : (
        <p className="callout">
          {c.creator === me
            ? 'Đến lượt bạn: nộp bằng chứng ở thẻ bên cạnh, trước hạn. Bằng chứng là công khai và không sửa được sau khi nộp.'
            : 'Chờ creator nộp bằng chứng. Quá hạn mà chưa nộp thì campaign chuyển sang hoàn tiền.'}
        </p>
      )}
      {late && canSettle(c, snap.cases, snap.now) && (
        <>
          <p className="callout callout-rose">
            Đã quá hạn nộp mà chưa có bằng chứng. Chốt để campaign chuyển sang hoàn tiền; ai cũng bấm được.
          </p>
          <Settle ctx={ctx} campaign={c} />
        </>
      )}
    </section>
  )
}

function ReviewCard({ ctx, campaign: c, index }: Scope) {
  const { snap, me } = ctx
  const m = c.milestones[index]
  const court = snap.cases.find((x) => x.id === m.caseId)
  const chip = court ? caseStatus(court, snap.now).chip : undefined
  const deadline = court ? courtDeadline(court, snap.now) : null
  const phase = !court
    ? ''
    : court.state === CaseState.DRAWING
      ? 'Hạn nhận ghế'
      : revealOpen(court, snap.now)
        ? 'Hạn reveal'
        : 'Hạn commit'
  return (
    <section className="card stack" aria-labelledby={`review-${index}-title`}>
      <div className="card-head">
        <h3 className="card-title" id={`review-${index}-title`}>
          {['Tòa đang xét', 'Tòa mở rộng'][m.stage]}
        </h3>
        {chip && <StatusChip status={chip} />}
      </div>
      {deadline !== null && (
        <KeyValue k={phase} v={timeLeft(snap.now, deadline)} tone={urgent(snap.now, deadline) ? 'rose' : undefined} />
      )}
      {court && <CourtActions ctx={ctx} campaign={c} court={court} />}
      {!(court && court.state !== CaseState.CLOSED && court.judges.includes(me)) && (
        <p className="muted t-body-sm">
          Judge được bốc bằng vé từ những ai đã đặt cọc từ trước. Mỗi Judge bỏ phiếu kín kèm lý do; phiếu và lý do chỉ
          lộ ra khi reveal.
        </p>
      )}
    </section>
  )
}

function Settle({ ctx, campaign: c }: { ctx: Ctx; campaign: Campaign }) {
  const { me, busy, run } = ctx
  return (
    <button
      className="btn btn-primary btn-block"
      disabled={busy}
      onClick={() => run(() => send(me, { to: 'escrow', fn: 'settle', args: [c.id] }), 'Đã chốt.')}
    >
      Chốt
    </button>
  )
}

/** What can still be done about a court that has not closed: the Judge on it votes on their own
 *  page, and once it has ruled anyone can apply the ruling. */
function CourtActions({ ctx, campaign: c, court }: { ctx: Ctx; campaign: Campaign; court: Case }) {
  const { snap, me } = ctx
  const open = court.state !== CaseState.CLOSED
  const mine = court.judges.includes(me)
  if (!open) return null
  return (
    <>
      {mine && (
        <>
          <p className="callout callout-cream">
            Bạn đang giữ ghế ở tòa #{String(court.id)}. Vào trang Judge để commit hoặc reveal phiếu của bạn.
          </p>
          <a className="btn btn-primary btn-block" href="#judge">
            Mở trang Judge
          </a>
        </>
      )}
      {canSettle(c, snap.cases, snap.now) && (
        <>
          <p className="callout callout-cream">Tòa đã xong. Chốt để áp phán quyết vào milestone; ai cũng bấm được.</p>
          <Settle ctx={ctx} campaign={c} />
        </>
      )}
    </>
  )
}

// ---- appeal crowdfund ------------------------------------------------------------------

/** A PASS that can still be appealed, or whose appeal court is now sitting: what the appeal
 *  costs, what each outcome means, and how to put money on it. */
function AppealCard({ ctx, campaign: c, index }: Scope) {
  const { snap, me, busy, run } = ctx
  const m = c.milestones[index]
  const seats = c.courtSize + 2
  const bond = BigInt(seats + 3) * m.fee
  const missing = bond - m.appealRaised
  const running = m.state === MilestoneState.IN_REVIEW
  const open = !running && snap.now < m.deadline
  const court = running ? snap.cases.find((x) => x.id === m.caseId) : undefined
  const [shareAmount, setShareAmount] = useState('')
  const [formOpen, setFormOpen] = useState(false)
  let shareValue = 0n
  try {
    shareValue = parseUsdc(shareAmount)
  } catch {
    // Left at zero; the checks below report it.
  }
  const shareOk = shareValue >= m.fee && shareValue < missing
  const appeal = () =>
    run(async () => {
      await ensureAllowance(me, 'escrow', missing)
      await send(me, { to: 'escrow', fn: 'appeal', args: [c.id] })
    }, `Đã kháng cáo. ${seats} Judge chưa từng xét vụ này sẽ xét lại đúng bằng chứng này.`)
  const fund = () =>
    run(async () => {
      await ensureAllowance(me, 'escrow', shareValue)
      await send(me, { to: 'escrow', fn: 'fundAppeal', args: [c.id, shareValue] })
      setShareAmount('')
    }, 'Đã góp vào tiền cược kháng cáo. Kháng cáo mở khi đủ tiền cược.')

  return (
    <section className="card stack appeal-card" aria-labelledby="appeal-title">
      <div className="card-head">
        <h3 className="card-title" id="appeal-title">
          Kháng cáo góp chung
        </h3>
        {running ? (
          <Chip tone="mint">Đang mở tòa {seats} Judge</Chip>
        ) : open ? (
          <Chip tone="rose">{timeLeft(snap.now, m.deadline)}</Chip>
        ) : (
          <Chip>Đã hết hạn kháng cáo</Chip>
        )}
      </div>
      <div className="appeal-amounts tabular">
        <div className="appeal-row">
          <span className="appeal-val">
            {usdc(bond)} {SYMBOL}
          </span>
          <span className="appeal-label">
            Tiền cược cần (tối thiểu {usdc(m.fee)} {SYMBOL}/người)
          </span>
        </div>
        <div className="appeal-divider" />
        <div className="appeal-row">
          <span className="appeal-val">
            {usdc(m.appealRaised)} {SYMBOL}
          </span>
          <span className="appeal-label">
            {running
              ? `Đã góp · Tòa kháng cáo ${seats} Judge đã mở`
              : missing > 0n
                ? `Đã góp · Cần thêm ${usdc(missing)} ${SYMBOL}`
                : 'Đã góp đủ quỹ'}
          </span>
        </div>
      </div>
      <div className="appeal-bar tabular">
        <progress
          className="appeal-track"
          max={Number(bond)}
          value={Number(m.appealRaised)}
          aria-label={`Tiền cược kháng cáo: đã có ${usdc(m.appealRaised)} trên ${usdc(bond)} ${SYMBOL}`}
        />
        <span className="appeal-bar-text" aria-hidden="true">
          <span className="appeal-bar-pill">
            {usdc(m.appealRaised)} / {usdc(bond)} {SYMBOL}
          </span>
        </span>
      </div>
      <div className="appeal-rules">
        <p>
          <strong>Nếu lật được</strong> (tòa kháng cáo {seats} Judge cho {(seats + 1) / 2} phiếu FAIL): nhận lại tiền
          cược, cộng một nửa số tiền cọc bị phạt của các Judge đã bỏ phiếu PASS.
        </p>
        <p>
          <strong>Nếu không lật được:</strong> tiền cược trả phí cho tòa kháng cáo và bồi thường {usdc(3n * m.fee)}{' '}
          {SYMBOL} cho creator vì bị chậm; phần còn lại trả về.
        </p>
        <p>
          Ai cũng được kháng cáo, một lần cho mỗi lần nộp; mỗi phần góp từ {usdc(m.fee)} {SYMBOL} và chia kết quả theo
          tỉ lệ đã góp. Hết hạn kháng cáo mà chưa đủ thì mọi phần góp được trả lại.
        </p>
      </div>
      {open && (
        <>
          <div className="appeal-actions">
            <button
              type="button"
              className="btn btn-secondary btn-block"
              aria-expanded={formOpen}
              aria-controls="appeal-share"
              onClick={() => setFormOpen((value) => !value)}
            >
              Góp một phần
            </button>
            {formOpen && (
              <form
                id="appeal-share"
                className="partial-form"
                onSubmit={(event) => {
                  event.preventDefault()
                  fund()
                }}
              >
                <label className="field-label" htmlFor="appeal-share-amount">
                  Nhập số {SYMBOL} muốn góp (từ {usdc(m.fee)} đến dưới {usdc(missing)})
                </label>
                <div className="partial-input-row">
                  <input
                    id="appeal-share-amount"
                    className="input input-usdc tabular"
                    inputMode="decimal"
                    autoComplete="off"
                    value={shareAmount}
                    aria-invalid={shareAmount !== '' && !shareOk}
                    onChange={(e) => setShareAmount(e.target.value)}
                  />
                  <button className="btn btn-primary btn-sm" disabled={busy || !shareOk}>
                    Xác nhận
                  </button>
                </div>
                {shareAmount !== '' && !shareOk && (
                  <p className="field-error tabular">
                    Phần góp phải từ {usdc(m.fee)} {SYMBOL} và nhỏ hơn phần còn thiếu {usdc(missing)} {SYMBOL}.
                  </p>
                )}
              </form>
            )}
            <button className="btn btn-primary btn-block" disabled={busy} onClick={appeal}>
              {m.appealRaised > 0n ? `Góp nốt ${usdc(missing)} ${SYMBOL} & mở kháng cáo` : `Kháng cáo (cược ${usdc(bond)} ${SYMBOL})`}
            </button>
          </div>
        </>
      )}
      {court && <CourtActions ctx={ctx} campaign={c} court={court} />}
    </section>
  )
}

// ---- evidence form ---------------------------------------------------------------------

const EVIDENCE_TYPES = ['GIT_COMMIT', 'GIT_TAG', 'RELEASE_ARTIFACT', 'DOCUMENT', 'MEDIA', 'DATASET', 'URL']
const emptyItem = (): EvidenceItem => ({ type: 'URL', url: '', ref: '' })

function EvidenceForm({ ctx, campaign: c }: { ctx: Ctx; campaign: Campaign }) {
  const { snap, me, busy, run } = ctx
  const milestone = c.milestones[c.current]
  const deposit = milestone.submissions === 0 ? (milestone.budget * snap.depositBps) / 10000n : 0n
  const [note, setNote] = useState('')
  const [items, setItems] = useState<EvidenceItem[]>([emptyItem()])
  const update = (index: number, patch: Partial<EvidenceItem>) =>
    setItems(items.map((item, i) => (i === index ? { ...item, ...patch } : item)))
  const filled = items.filter((item) => item.url.trim())
  // Terms freeze on chain: a malformed link could never be corrected afterwards.
  const ready = filled.length > 0 && filled.every((item) => safeUrl(item.url.trim()))

  const submit = () =>
    run(async () => {
      const evidence = JSON.stringify({ version: 1, note: note.trim(), items: filled })
      if (deposit > 0n) await ensureAllowance(me, 'escrow', deposit)
      await send(me, { to: 'escrow', fn: 'submitEvidence', args: [c.id, evidence] })
    }, 'Đã nộp bằng chứng. Vụ xét đã mở, chờ bốc tòa.')

  return (
    <form
      className="card stack"
      onSubmit={(event) => {
        event.preventDefault()
        submit()
      }}
    >
      <div className="card-head">
        <h3 className="card-title">{milestone.submissions === 0 ? 'Nộp bằng chứng' : 'Nộp lại bằng chứng'}</h3>
        <Chip tone="cream" dot>
          Việc của creator
        </Chip>
      </div>
      <p className="muted t-body-sm">
        Bằng chứng là công khai và không sửa được sau khi nộp. Hãy đưa đường dẫn mà Judge mở được để đối chiếu với từng
        tiêu chí.
      </p>
      {deposit > 0n && (
        <p className="callout callout-cream">
          Nộp bằng chứng lần đầu cho milestone này kèm tiền đặt cọc {usdc(deposit)} {SYMBOL} (
          {Number(snap.depositBps) / 100}% ngân sách). Bạn nhận lại đủ khi milestone được nghiệm thu. Nếu milestone kết
          thúc với phán quyết FAIL, tiền đặt cọc được chia cho người đã góp. Lần nộp lại không cần đặt thêm.
        </p>
      )}
      <div className="field">
        <label className="field-label" htmlFor="evidence-note">
          Ghi chú cho Judge
        </label>
        <textarea id="evidence-note" className="textarea" value={note} onChange={(e) => setNote(e.target.value)} />
      </div>
      <div className="field">
        <span className="field-label">Đường dẫn bằng chứng</span>
        <div className="evidence-items">
          {items.map((item, index) => {
            const typed = item.url.trim() !== ''
            const bad = typed && !safeUrl(item.url.trim())
            return (
              <div key={index} className="evidence-item">
                <div className="select-wrap">
                  <select
                    className="select"
                    aria-label={`Kiểu mục ${index + 1}`}
                    value={item.type}
                    onChange={(e) => update(index, { type: e.target.value })}
                  >
                    {EVIDENCE_TYPES.map((type) => (
                      <option key={type}>{type}</option>
                    ))}
                  </select>
                  <Icon name="chevron-down" size={14} />
                </div>
                <input
                  className="input url"
                  aria-label={`Đường dẫn mục ${index + 1}`}
                  inputMode="url"
                  autoComplete="off"
                  placeholder="https://…"
                  aria-invalid={bad}
                  value={item.url}
                  onChange={(e) => update(index, { url: e.target.value })}
                />
                <button
                  type="button"
                  className="btn btn-quiet"
                  aria-label={`Bỏ mục ${index + 1}`}
                  disabled={items.length === 1}
                  onClick={() => setItems(items.filter((_, i) => i !== index))}
                >
                  <Icon name="trash" size={14} />
                </button>
                <input
                  className="input ref"
                  aria-label={`Commit hoặc tag của mục ${index + 1}`}
                  autoComplete="off"
                  placeholder="commit / tag (không bắt buộc)"
                  value={item.ref ?? ''}
                  onChange={(e) => update(index, { ref: e.target.value })}
                />
                {bad && <p className="field-error span-all">Đường dẫn phải bắt đầu bằng http:// hoặc https://.</p>}
              </div>
            )
          })}
        </div>
      </div>
      <div className="btn-row">
        <button type="button" className="btn btn-quiet" onClick={() => setItems([...items, emptyItem()])}>
          <Icon name="plus" size={14} />
          Thêm mục
        </button>
        <button className="btn btn-primary" disabled={busy || !ready}>
          {milestone.submissions === 0 ? 'Nộp bằng chứng' : 'Nộp lại bằng chứng'}
        </button>
      </div>
    </form>
  )
}
