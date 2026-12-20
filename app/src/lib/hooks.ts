// Small browser hooks shared by the shell and the pages.
import { useEffect, useLayoutEffect, useState, type RefObject } from 'react'

/** An element's inline size, kept current as the element or the viewport resizes; 0 until first
 *  measured. Measured before paint, so nothing is drawn with a figure that does not fit. */
export function useWidth(ref: RefObject<HTMLElement>) {
  const [width, setWidth] = useState(0)
  useLayoutEffect(() => {
    const node = ref.current
    if (!node) return
    const measure = () => setWidth(node.getBoundingClientRect().width)
    measure()
    const observer = new ResizeObserver(measure)
    observer.observe(node)
    return () => observer.disconnect()
  }, [ref])
  return width
}

/** Tracks a CSS media query, so markup follows the same breakpoint the stylesheet uses. */
export function useMediaQuery(query: string): boolean {
  const [matches, setMatches] = useState(() => window.matchMedia(query).matches)
  useEffect(() => {
    const media = window.matchMedia(query)
    const onChange = () => setMatches(media.matches)
    onChange()
    media.addEventListener('change', onChange)
    return () => media.removeEventListener('change', onChange)
  }, [query])
  return matches
}

export const NARROW = '(max-width: 760px)'

/** DESIGN.md's other breakpoint: below it every grid stacks and the topbar has no room for extras. */
export const STACKED = '(max-width: 960px)'

/** Whether the visitor asked for less motion (DESIGN.md: every animation shuts off). */
export const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

/** Opens or closes a top-layer popover where the browser has the Popover API; a no-op elsewhere. */
type PopoverElement = HTMLElement & { showPopover?: () => void; hidePopover?: () => void }
export const showPopover = (el: Element | null) => (el as PopoverElement | null)?.showPopover?.()
export const hidePopover = (el: Element | null) => (el as PopoverElement | null)?.hidePopover?.()

/** Whether a popover is open, read from its own `toggle` events. When `resetKey` changes the
 *  answer is cleared first: removing the popover attribute closes it without an event. */
export function usePopoverOpen(ref: RefObject<Element>, resetKey?: unknown): boolean {
  const [open, setOpen] = useState(false)
  useEffect(() => {
    const node = ref.current
    setOpen(false)
    if (!node) return
    const onToggle = (event: Event) => setOpen((event as Event & { newState?: string }).newState === 'open')
    node.addEventListener('toggle', onToggle)
    return () => node.removeEventListener('toggle', onToggle)
  }, [ref, resetKey])
  return open
}

/** Scrolls to an element and hands it focus, so keyboard and screen-reader users follow. */
export function jumpTo(id: string) {
  const target = document.getElementById(id)
  if (!target) return
  target.scrollIntoView({ block: 'start', behavior: reducedMotion() ? 'auto' : 'smooth' })
  const heading = (target.querySelector('[data-jump-heading]') as HTMLElement | null) ?? target
  heading.focus({ preventScroll: true })
}
