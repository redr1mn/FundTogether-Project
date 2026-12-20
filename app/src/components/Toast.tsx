// The outcome of an action, as a flat carbon toast in the corner. A success leaves by itself
// after 2.8s unless it is being read (pointer or focus inside); an error stays until closed,
// because a failed transaction is the only place the reason is shown.
import { useEffect, useRef } from 'react'
import { Icon } from './Icon'
import { hidePopover, showPopover } from '../lib/hooks'

export type Notice = { id: number; kind: 'ok' | 'error'; text: string }

const DISMISS_AFTER = 2800

export function Toast({ notice, onClose }: { notice: Notice; onClose: () => void }) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const node = ref.current
    if (!node) return
    // popover="manual" puts the toast above menus and bars without light-dismiss. Without
    // the Popover API the element simply stays in the page, fixed in the corner.
    try {
      showPopover(node)
    } catch {
      node.removeAttribute('popover')
    }

    let timer = 0
    const pause = () => window.clearTimeout(timer)
    const resume = () => {
      if (notice.kind !== 'ok') return
      pause()
      timer = window.setTimeout(onClose, DISMISS_AFTER)
    }
    if (notice.kind === 'ok') {
      timer = window.setTimeout(onClose, DISMISS_AFTER)
      node.addEventListener('pointerenter', pause)
      node.addEventListener('pointerleave', resume)
      node.addEventListener('focusin', pause)
      node.addEventListener('focusout', resume)
    }
    return () => {
      pause()
      node.removeEventListener('pointerenter', pause)
      node.removeEventListener('pointerleave', resume)
      node.removeEventListener('focusin', pause)
      node.removeEventListener('focusout', resume)
      hidePopover(node)
    }
  }, [notice, onClose])

  return (
    <div className="toast" {...({ popover: 'manual' } as Record<string, string>)} ref={ref} role={notice.kind === 'error' ? 'alert' : 'status'}>
      <span>
        <span className="toast-kind">
          <Icon name={notice.kind === 'error' ? 'alert' : 'check'} size={14} />
          {notice.kind === 'error' ? 'Không thực hiện được' : 'Xong'}
        </span>
        {notice.text}
      </span>
      <button type="button" className="toast-close" onClick={onClose}>
        Đóng
      </button>
    </div>
  )
}
