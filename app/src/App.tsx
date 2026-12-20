// The shell: topbar, chain bar, the current screen, and the toast. Everything on screen is
// read straight from the chain (lib/data.ts); every write goes through `run`.
import { useCallback, useEffect, useRef, useState } from 'react'
import { zeroAddress, type Address } from 'viem'
import { SYMBOL, connectWallet, connectedWallet, demoAccounts, isLocal, watchWallet } from './lib/chain'
import { readView, viewPath, type Ctx, type View } from './lib/context'
import { usdc, useSnapshot } from './lib/data'
import { NARROW, STACKED, useMediaQuery } from './lib/hooks'
import { todosFor } from './lib/todo'
import { ChainBar } from './components/ChainBar'
import { Skeleton } from './components/Skeleton'
import { Toast, type Notice } from './components/Toast'
import { RoleSwitcher, TodoButton, Topbar, WalletPill } from './components/Topbar'
import { CampaignListPage } from './pages/CampaignListPage'
import { CampaignPage } from './pages/CampaignPage'
import { CreatePage } from './pages/CreatePage'
import { JudgePage } from './pages/JudgePage'

const TITLES = { list: 'Campaign', campaign: 'Campaign', create: 'Tạo campaign', judge: 'Judge' } as const

export function App() {
  const narrow = useMediaQuery(NARROW)
  const stacked = useMediaQuery(STACKED)
  const [accountIndex, setAccountIndex] = useState(() =>
    Number(new URLSearchParams(location.search).get('as') ?? localStorage.getItem('ft:account') ?? 1),
  )
  const [view, setView] = useState<View>(readView)
  const [busy, setBusy] = useState(false)
  const [notice, setNotice] = useState<Notice | null>(null)
  const [wallet, setWallet] = useState<Address | null>(null)
  const main = useRef<HTMLElement>(null)
  const noticeId = useRef(0)
  // Before a wallet is connected the page is read-only, as seen by nobody in particular.
  const me = isLocal ? demoAccounts[accountIndex].address : (wallet ?? zeroAddress)
  const { snapshot, error, refresh } = useSnapshot(me)

  useEffect(() => {
    const onHash = () => setView(readView())
    window.addEventListener('hashchange', onHash)
    return () => window.removeEventListener('hashchange', onHash)
  }, [])

  useEffect(() => {
    if (isLocal) return
    connectedWallet().then(setWallet, () => {})
    return watchWallet(setWallet)
  }, [])

  const tell = (kind: Notice['kind'], text: string) => setNotice({ id: ++noticeId.current, kind, text })
  const closeNotice = useCallback(() => setNotice(null), [])

  const connect = async () => {
    setNotice(null)
    try {
      setWallet(await connectWallet())
    } catch (cause) {
      tell('error', cause instanceof Error ? cause.message : String(cause))
    }
  }

  const go = (next: View) => {
    location.hash = viewPath(next)
  }

  const run: Ctx['run'] = async (action, done) => {
    if (!isLocal && !wallet) {
      await connect()
      return
    }
    setBusy(true)
    setNotice(null)
    try {
      await action()
      if (done) tell('ok', done)
    } catch (cause) {
      tell('error', cause instanceof Error ? cause.message : String(cause))
    } finally {
      await refresh()
      setBusy(false)
    }
  }

  const chooseAccount = (index: number) => {
    localStorage.setItem('ft:account', String(index))
    setAccountIndex(index)
    setNotice(null)
  }

  // Each new screen starts at the top and takes focus; a jump to a milestone scrolls itself.
  const shown = view.name === 'campaign' && snapshot ? snapshot.campaigns.find((c) => c.id === view.id) : undefined
  const title = shown ? shown.terms.title : TITLES[view.name]
  const anchored = view.name === 'campaign' && view.milestone !== undefined
  useEffect(() => {
    document.title = `${title} · FundTogether`
    if (anchored) return
    window.scrollTo(0, 0)
    main.current?.focus({ preventScroll: true })
  }, [title, anchored])

  const balance = snapshot ? `${usdc(snapshot.me.token)} ${SYMBOL}` : '…'
  const todos = snapshot ? todosFor(snapshot) : []

  return (
    <>
      <a className="skip-link" href="#main">
        Bỏ qua điều hướng
      </a>
      <Topbar screen={view.name} narrow={narrow}>
        <TodoButton todos={todos} />
        {isLocal ? (
          <RoleSwitcher index={accountIndex} onChoose={chooseAccount} balance={balance} labelOnly={stacked} />
        ) : wallet ? (
          <WalletPill address={wallet} balance={balance} />
        ) : (
          <button className="btn btn-sm btn-primary" onClick={connect}>
            Kết nối ví
          </button>
        )}
      </Topbar>
      <ChainBar busy={busy} run={run} me={me} time={snapshot?.now} balance={narrow ? balance : undefined} wallet={wallet} />
      <main id="main" className="container page" ref={main} tabIndex={-1}>
        <span className="sr-only" role="status">
          {busy ? 'Đang gửi giao dịch và chờ chain xác nhận…' : ''}
        </span>
        {error && (
          <div className="callout callout-rose page-error" role="alert">
            {error}
          </div>
        )}
        {!snapshot ? (
          !error && <Skeleton />
        ) : (
          <Screen ctx={{ snap: snapshot, me, busy, run, go }} view={view} />
        )}
      </main>
      {notice && <Toast key={notice.id} notice={notice} onClose={closeNotice} />}
    </>
  )
}

function Screen({ ctx, view }: { ctx: Ctx; view: View }) {
  if (view.name === 'create') return <CreatePage ctx={ctx} />
  if (view.name === 'judge') return <JudgePage ctx={ctx} />
  if (view.name === 'campaign') {
    const campaign = ctx.snap.campaigns.find((c) => c.id === view.id)
    if (!campaign)
      return (
        <div className="empty">
          <h1 className="sr-only">Campaign</h1>
          <div className="card">
            <h2 className="card-title tabular">Không có campaign #{String(view.id)}.</h2>
            <a className="btn btn-secondary" href="#">
              Về danh sách campaign
            </a>
          </div>
        </div>
      )
    return <CampaignPage key={String(campaign.id)} ctx={ctx} campaign={campaign} jump={view.milestone} />
  }
  return <CampaignListPage ctx={ctx} />
}
