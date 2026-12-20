// Creating a campaign. The terms freeze on chain the moment it is created, so the form checks
// everything against the rules the contract enforces (SPEC 4.1, luật 1 và 1b) before the
// button enables, and each problem is shown next to the field that caused it.
import { useState } from 'react'
import { decodeEventLog } from 'viem'
import { SYMBOL, abis, addresses, send } from '../lib/chain'
import type { Ctx } from '../lib/context'
import { parseUsdc, usdc } from '../lib/data'
import { CATEGORY_LABELS, indexLabel, safeUrl } from '../lib/display'
import { Chip } from '../components/Chip'
import { Icon } from '../components/Icon'
import { KeyValue } from '../components/KeyValue'

type MilestoneRow = { title: string; budget: string; days: string; criteria: string }
type Problem = { text: string; at?: number }

const CATEGORIES = Object.keys(CATEGORY_LABELS)
const MAX_MILESTONES = 8
const MAX_TERMS_BYTES = 8192
const emptyRow = (): MilestoneRow => ({ title: '', budget: '', days: '14', criteria: '' })
const seconds = (days: string) => BigInt(Math.round(Number(days) * 86400))

export function CreatePage({ ctx }: { ctx: Ctx }) {
  const { snap, me, busy, run, go } = ctx
  const [title, setTitle] = useState('')
  const [summary, setSummary] = useState('')
  const [category, setCategory] = useState(CATEGORIES[0])
  const [links, setLinks] = useState('')
  const [fundingDays, setFundingDays] = useState('14')
  const [fee, setFee] = useState('1')
  const [staged, setStaged] = useState(false)
  const [courtSize, setCourtSize] = useState(3)
  const [roundDays, setRoundDays] = useState('7')
  const [rows, setRows] = useState<MilestoneRow[]>([emptyRow()])
  const update = (index: number, patch: Partial<MilestoneRow>) =>
    setRows(rows.map((row, i) => (i === index ? { ...row, ...patch } : row)))

  let budgets: bigint[] = []
  let feeBps = 0n
  try {
    budgets = rows.map((row) => parseUsdc(row.budget))
    feeBps = BigInt(Math.round(Number(fee.replace(',', '.')) * 100) || 0)
  } catch {
    // Left as zero; the checks below report it.
  }
  const goal = budgets.reduce((sum, value) => sum + value, 0n)
  const feePercent = Number(feeBps) / 100
  const linkList = links.split(/\s+/).filter(Boolean)
  const terms = JSON.stringify({
    version: 1,
    title: title.trim(),
    summary: summary.trim(),
    category,
    links: linkList,
    milestones: rows.map((row) => ({
      title: row.title.trim(),
      criteria: row.criteria.split('\n').map((line) => line.trim()).filter(Boolean),
    })),
  })

  const problems: Problem[] = []
  if (!title.trim()) problems.push({ text: 'Cần có tên campaign.' })
  linkList
    .filter((link) => !safeUrl(link))
    .forEach((link) => problems.push({ text: `Đường dẫn không hợp lệ: ${link}. Cần bắt đầu bằng http:// hoặc https://.` }))
  if (new TextEncoder().encode(terms).length > MAX_TERMS_BYTES)
    problems.push({ text: `Mô tả và tiêu chí quá dài: tối đa ${MAX_TERMS_BYTES.toLocaleString('vi-VN')} byte.` })
  rows.forEach((row, i) => {
    if (!row.title.trim()) problems.push({ text: 'Milestone cần có tên.', at: i })
    if (!row.criteria.trim()) problems.push({ text: 'Milestone cần ít nhất một tiêu chí nghiệm thu.', at: i })
    const judgeFee = ((budgets[i] ?? 0n) * feeBps) / 10000n
    if (judgeFee === 0n) problems.push({ text: 'Phí cho mỗi Judge đang bằng 0.', at: i })
    else if ((budgets[i] ?? 0n) <= BigInt(4 * courtSize + 8) * judgeFee)
      problems.push({
        text: `Tỉ lệ phí Judge quá cao: phải dưới ${courtSize === 5 ? '3,57' : '5'}% với tòa ${courtSize} Judge.`,
        at: i,
      })
    if (!(Number(row.days) > 0)) problems.push({ text: 'Cần thời hạn nộp lớn hơn 0 ngày.', at: i })
  })
  if (!(Number(fundingDays) > 0)) problems.push({ text: 'Thời gian gọi vốn phải lớn hơn 0 ngày.' })
  if (staged && !(Number(roundDays) > 0)) problems.push({ text: 'Thời gian mỗi vòng góp sau phải lớn hơn 0 ngày.' })
  const pageProblems = problems.filter((p) => p.at === undefined)
  const problemsAt = (index: number) => problems.filter((p) => p.at === index)

  const create = () =>
    run(async () => {
      const receipt = await send(me, {
        to: 'escrow',
        fn: 'createCampaign',
        args: [
          goal,
          snap.now + seconds(fundingDays),
          staged ? seconds(roundDays) : 0n,
          feeBps,
          courtSize,
          budgets,
          rows.map((row) => seconds(row.days)),
          terms,
        ],
      })
      for (const log of receipt.logs) {
        if (log.address.toLowerCase() !== addresses.escrow.toLowerCase()) continue
        const event = decodeEventLog({ abi: abis.escrow, data: log.data, topics: log.topics }) as any
        if (event.eventName === 'CampaignCreated') go({ name: 'campaign', id: event.args.campaignId })
      }
    }, 'Đã tạo campaign. Điều khoản đã đóng băng trên chain.')

  return (
    <>
      <header className="page-head">
        <div className="page-head-main">
          <p className="eyebrow">Campaign mới</p>
          <h1 className="t-display">Tạo campaign</h1>
          <p className="lede">
            Mọi thứ dưới đây đóng băng ngay khi tạo: goal, milestone, ngân sách, tiêu chí. Tiền chỉ đến tay bạn theo
            từng milestone, sau khi có đủ phiếu PASS của các Judge.
          </p>
        </div>
      </header>

      <div className="form-layout">
        <div className="form-stack">
          <section className="card form-card" aria-labelledby="details-title">
            <div className="card-head">
              <div>
                <h2 className="card-title" id="details-title">
                  Chi tiết campaign
                </h2>
                <p className="card-sub">Tên, mô tả, cách gọi vốn và phí Judge.</p>
              </div>
            </div>
            <div className="field">
              <label className="field-label" htmlFor="campaign-title">
                Tên campaign
              </label>
              <input
                id="campaign-title"
                className="input"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Ví dụ: Thư viện xử lý tiếng Việt, quý 1/2027"
              />
            </div>
            <div className="field">
              <label className="field-label" htmlFor="campaign-summary">
                Mô tả ngắn
              </label>
              <textarea
                id="campaign-summary"
                className="textarea"
                value={summary}
                onChange={(e) => setSummary(e.target.value)}
              />
            </div>
            <div className="form-grid">
              <div className="field">
                <label className="field-label" htmlFor="campaign-category">
                  Loại công việc
                </label>
                <div className="select-wrap">
                  <select
                    id="campaign-category"
                    className="select"
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                  >
                    {CATEGORIES.map((code) => (
                      <option key={code} value={code}>
                        {CATEGORY_LABELS[code]}
                      </option>
                    ))}
                  </select>
                  <Icon name="chevron-down" size={14} />
                </div>
              </div>
              <div className="field">
                <label className="field-label" htmlFor="campaign-funding">
                  Cách gọi vốn
                </label>
                <div className="select-wrap">
                  <select
                    id="campaign-funding"
                    className="select"
                    value={staged ? 'staged' : 'whole'}
                    onChange={(e) => setStaged(e.target.value === 'staged')}
                  >
                    <option value="whole">Một lần cho cả campaign</option>
                    <option value="staged">Theo từng milestone</option>
                  </select>
                  <Icon name="chevron-down" size={14} />
                </div>
              </div>
              <div className="field">
                <label className="field-label" htmlFor="campaign-court">
                  Tòa đầu của mỗi lần nộp
                </label>
                <div className="select-wrap">
                  <select
                    id="campaign-court"
                    className="select"
                    value={courtSize}
                    onChange={(e) => setCourtSize(Number(e.target.value))}
                  >
                    <option value="3">3 Judge</option>
                    <option value="5">5 Judge</option>
                  </select>
                  <Icon name="chevron-down" size={14} />
                </div>
              </div>
              <div className="field">
                <label className="field-label" htmlFor="campaign-days">
                  {staged ? 'Thời gian gọi vốn cho milestone 1 (ngày)' : 'Thời gian gọi vốn (ngày)'}
                </label>
                <input
                  id="campaign-days"
                  className="input"
                  inputMode="decimal"
                  value={fundingDays}
                  onChange={(e) => setFundingDays(e.target.value)}
                />
              </div>
              {staged && (
                <div className="field">
                  <label className="field-label" htmlFor="campaign-round">
                    Thời gian mỗi vòng góp sau (ngày)
                  </label>
                  <input
                    id="campaign-round"
                    className="input"
                    inputMode="decimal"
                    value={roundDays}
                    onChange={(e) => setRoundDays(e.target.value)}
                  />
                </div>
              )}
              <div className="field">
                <label className="field-label" htmlFor="campaign-fee">
                  Phí cho mỗi Judge (% ngân sách milestone)
                </label>
                <input
                  id="campaign-fee"
                  className="input"
                  inputMode="decimal"
                  value={fee}
                  onChange={(e) => setFee(e.target.value)}
                />
              </div>
            </div>
            <p className="field-hint">
              {staged
                ? 'Theo từng milestone: backer chỉ góp cho milestone kế tiếp, sau khi đã thấy kết quả milestone trước. Bạn chỉ chắc chắn có ngân sách của milestone đang làm; một vòng góp không đủ thì campaign dừng ở đó.'
                : 'Một lần: toàn bộ goal được góp trước khi bắt đầu. Bạn chắc chắn có đủ ngân sách cho mọi milestone được nghiệm thu; backer cam kết tiền cho cả campaign ngay từ đầu.'}
            </p>
            <p className="field-hint">
              {courtSize === 5
                ? 'Tòa 5 Judge: PASS cần đủ 5 phiếu PASS, tòa kháng cáo có 7 Judge. Theo mô hình, cả hai loại phán quyết sai giảm khoảng một nửa so với tòa 3 Judge; đổi lại mỗi lần nộp tốn thêm khoảng 2,5 phí Judge và cần nhiều Judge hơn.'
                : 'Tòa 3 Judge: PASS cần đủ 3 phiếu PASS, tòa kháng cáo có 5 Judge. Ít phí hơn; phù hợp với milestone giá trị nhỏ.'}
            </p>
            <div className="field">
              <label className="field-label" htmlFor="campaign-links">
                Đường dẫn (repo, website), cách nhau bằng dấu cách
              </label>
              <input
                id="campaign-links"
                className="input"
                inputMode="url"
                autoComplete="off"
                placeholder="https://…"
                value={links}
                aria-invalid={linkList.some((link) => !safeUrl(link))}
                onChange={(e) => setLinks(e.target.value)}
              />
            </div>
          </section>

          {rows.map((row, index) => (
            <section key={index} className="card form-card" aria-labelledby={`milestone-${index}-title`}>
              <div className="form-card-head">
                <span className="vote-num" aria-hidden="true">
                  {index + 1}
                </span>
                <h2 className="card-title" id={`milestone-${index}-title`}>
                  Milestone {index + 1}
                </h2>
                {rows.length > 1 && (
                  <button
                    type="button"
                    className="btn btn-quiet"
                    aria-label={`Xóa milestone ${index + 1}`}
                    onClick={() => setRows(rows.filter((_, i) => i !== index))}
                  >
                    <Icon name="trash" size={14} />
                    Xóa
                  </button>
                )}
              </div>
              <div className="form-grid">
                <div className="field span-all">
                  <label className="field-label" htmlFor={`milestone-${index}-name`}>
                    Tên
                  </label>
                  <input
                    id={`milestone-${index}-name`}
                    className="input"
                    value={row.title}
                    onChange={(e) => update(index, { title: e.target.value })}
                  />
                </div>
                <div className="field">
                  <label className="field-label" htmlFor={`milestone-${index}-budget`}>
                    Ngân sách ({SYMBOL})
                  </label>
                  <div className="input-unit">
                    <input
                      id={`milestone-${index}-budget`}
                      className="input input-usdc"
                      inputMode="decimal"
                      value={row.budget}
                      onChange={(e) => update(index, { budget: e.target.value })}
                    />
                    <span className="unit">{SYMBOL}</span>
                  </div>
                </div>
                <div className="field">
                  <label className="field-label" htmlFor={`milestone-${index}-days`}>
                    Hạn nộp (ngày)
                  </label>
                  <input
                    id={`milestone-${index}-days`}
                    className="input"
                    inputMode="decimal"
                    value={row.days}
                    onChange={(e) => update(index, { days: e.target.value })}
                  />
                </div>
                <div className="field span-all">
                  <label className="field-label" htmlFor={`milestone-${index}-criteria`}>
                    Tiêu chí nghiệm thu, mỗi dòng một tiêu chí
                  </label>
                  <textarea
                    id={`milestone-${index}-criteria`}
                    className="textarea"
                    value={row.criteria}
                    placeholder={'Tag v1.4 tồn tại trên repo\nCI của tag đó xanh\nCHANGELOG có mục v1.4'}
                    onChange={(e) => update(index, { criteria: e.target.value })}
                  />
                </div>
              </div>
              <p className="field-hint">
                Viết tiêu chí sao cho một người không chuyên sâu kiểm được bằng cách mở đường dẫn. Hạn nộp tính từ lúc
                milestone này bắt đầu.
              </p>
              {problemsAt(index).length > 0 && (
                <ul className="problems" aria-label={`Còn thiếu ở milestone ${index + 1}`}>
                  {problemsAt(index).map((problem) => (
                    <li key={problem.text}>
                      <Icon name="alert" size={14} />
                      {problem.text}
                    </li>
                  ))}
                </ul>
              )}
            </section>
          ))}

          <div className="btn-row">
            <button
              type="button"
              className="btn btn-secondary"
              disabled={rows.length >= MAX_MILESTONES}
              onClick={() => setRows([...rows, emptyRow()])}
            >
              <Icon name="plus" size={16} />
              Thêm milestone
            </button>
            <span className="field-hint tabular">
              {rows.length}/{MAX_MILESTONES} milestone
            </span>
          </div>
        </div>

        <aside className="card stack rail" aria-labelledby="summary-title">
          <div className="card-head">
            <div>
              <h2 className="card-title" id="summary-title">
                Tóm tắt
              </h2>
              <p className="big-value tabular">
                {usdc(goal)} <span className="big-value-muted">{SYMBOL}</span>
              </p>
              <p className="total-caption">Goal: tổng ngân sách của {rows.length} milestone.</p>
            </div>
          </div>
          <div>
            {rows.map((row, i) => (
              <KeyValue key={i} k={`Milestone ${indexLabel(i)}`} v={row.title.trim() || 'chưa đặt tên'} />
            ))}
            <KeyValue k="Phí mỗi Judge" v={`${feePercent}% ngân sách milestone`} />
            <KeyValue k="Tòa đầu" v={`${courtSize} Judge`} />
            <KeyValue
              k="Gọi vốn"
              v={staged ? `theo từng milestone, ${roundDays} ngày mỗi vòng` : `một lần trong ${fundingDays} ngày`}
            />
          </div>
          <p className="muted t-body-sm">
            Mỗi Judge có phiếu hợp lệ nhận {feePercent}% ngân sách của milestone: {courtSize} Judge cho một lần xét,
            thêm 2 Judge nếu phiếu PASS không nhất trí. Kháng cáo không lật được phán quyết thì bên kháng cáo trả phí
            tòa kháng cáo.
          </p>
          {pageProblems.length > 0 ? (
            <ul className="problems" aria-label="Còn thiếu">
              {pageProblems.map((problem) => (
                <li key={problem.text}>
                  <Icon name="alert" size={14} />
                  {problem.text}
                </li>
              ))}
            </ul>
          ) : (
            <p>
              <Chip tone="mint">
                <Icon name="check" size={12} />
                Đủ điều kiện tạo
              </Chip>
            </p>
          )}
          <button className="btn btn-primary btn-block" disabled={busy || problems.length > 0} onClick={create}>
            Tạo campaign
          </button>
        </aside>
      </div>
    </>
  )
}
