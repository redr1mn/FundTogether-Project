// The topbar: logo, the three screens, and on the right what this account can do and who it is.
import { useRef, type ReactNode } from 'react'
import type { Address } from 'viem'
import { ROUTES, type View } from '../lib/context'
import { demoAccounts, short } from '../lib/chain'
import { hidePopover, usePopoverOpen } from '../lib/hooks'
import type { Todo } from '../lib/todo'
import { Icon } from './Icon'
import { Logo } from './Logo'

const LINKS: { href: string; label: string; screens: View['name'][] }[] = [
  { href: ROUTES.list, label: 'Campaign', screens: ['list', 'campaign'] },
  { href: ROUTES.create, label: 'Tạo campaign', screens: ['create'] },
  { href: ROUTES.judge, label: 'Judge', screens: ['judge'] },
]

// Attributes React 18 does not know yet; it passes them through to the DOM as written.
const POPOVER_TOGGLE = { popovertarget: 'main-menu', popovertargetaction: 'toggle' } as Record<string, string>
const AUTO_POPOVER = { popover: 'auto' } as Record<string, string>

/** One `<nav>` at every width: an inline row on desktop, a native popover menu on phones. */
export function Topbar({ screen, narrow, children }: { screen: View['name']; narrow: boolean; children: ReactNode }) {
  const menu = useRef<HTMLUListElement>(null)
  const open = usePopoverOpen(menu, narrow)

  return (
    <header className="topbar">
      <div className="container topbar-inner">
        <a className="brand" href={ROUTES.list}>
          <Logo />
        </a>
        <nav className="nav" aria-label="Điều hướng chính">
          <button
            type="button"
            className="menu-btn"
            aria-expanded={open}
            aria-controls="main-menu"
            {...POPOVER_TOGGLE}
          >
            <Icon name="menu" size={18} />
            <span className="sr-only">{open ? 'Đóng' : 'Mở'} menu điều hướng</span>
          </button>
          <ul
            id="main-menu"
            className="nav-links"
            ref={menu}
            {...(narrow ? ({ popover: 'auto' } as Record<string, string>) : {})}
          >
            {LINKS.map((link) => (
              <li key={link.href}>
                <a
                  className="nav-link"
                  href={link.href}
                  aria-current={link.screens.includes(screen) ? 'page' : undefined}
                  onClick={() => hidePopover(menu.current)}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="topbar-actions">{children}</div>
      </div>
    </header>
  )
}

/** Local chain: the pill is the role switcher, one option per public Anvil account. `labelOnly`
 *  leaves the address out of the options, for widths where it would not fit (≤ 960px). */
export function RoleSwitcher({
  index,
  onChoose,
  balance,
  labelOnly,
}: {
  index: number
  onChoose: (index: number) => void
  balance: string
  labelOnly: boolean
}) {
  return (
    <div className="wallet-pill">
      <span className="wallet-dot" aria-hidden="true" />
      <span className="pill-select">
        <select aria-label="Chọn tài khoản thử nghiệm" value={index} onChange={(e) => onChoose(Number(e.target.value))}>
          {demoAccounts.map((a, i) => (
            <option key={a.address} value={i}>
              {labelOnly ? a.label : `${a.label} · ${short(a.address)}`}
            </option>
          ))}
        </select>
        <Icon name="chevron-down" size={14} className="pill-chevron" />
      </span>
      <span className="pill-sep" aria-hidden="true" />
      <span className="pill-balance tabular">{balance}</span>
    </div>
  )
}

/** Public chain: the visitor's own wallet, once connected. */
export function WalletPill({ address, balance }: { address: Address; balance: string }) {
  return (
    <span className="wallet-pill" title={address}>
      <span className="wallet-dot" aria-hidden="true" />
      <span className="tabular">{short(address)}</span>
      <span className="pill-sep" aria-hidden="true" />
      <span className="pill-balance tabular">{balance}</span>
    </span>
  )
}

/** "Việc cần làm": everything the connected account can act on right now, one click away. */
export function TodoButton({ todos }: { todos: Todo[] }) {
  const list = useRef<HTMLUListElement>(null)
  const open = usePopoverOpen(list)
  return (
    <div className="todo">
      <button
        type="button"
        className="todo-btn"
        aria-label={`Việc cần làm: ${todos.length}`}
        aria-expanded={open}
        aria-controls="todo-list"
        {...({ popovertarget: 'todo-list', popovertargetaction: 'toggle' } as Record<string, string>)}
      >
        <Icon name="clock" size={12} stroke={1.75} />
        <span className="todo-label" aria-hidden="true">
          Việc cần làm
        </span>
        <span className="todo-count tabular" data-empty={todos.length === 0} aria-hidden="true">
          {todos.length}
        </span>
      </button>
      <ul
        id="todo-list"
        className="todo-list"
        {...AUTO_POPOVER}
        ref={list}
      >
        {todos.length === 0 ? (
          <li className="todo-empty">Không có việc cần làm ngay với tài khoản này.</li>
        ) : (
          <>
            <li className="todo-head">
              <p className="eyebrow">
                Việc cần làm <span className="tabular">({todos.length})</span>
              </p>
            </li>
            {todos.map((todo) => (
              <li key={todo.id}>
                <a className="todo-item" href={todo.href} onClick={() => hidePopover(list.current)}>
                  <span>{todo.text}</span>
                  <span className="todo-meta">
                    <span className="todo-where">{todo.where}</span>
                    {todo.left && (
                      <span className={`todo-time tabular${todo.urgent ? ' is-urgent' : ''}`}>· {todo.left}</span>
                    )}
                  </span>
                  <Icon name="arrow-up-right" size={14} />
                </a>
              </li>
            ))}
          </>
        )}
      </ul>
    </div>
  )
}
