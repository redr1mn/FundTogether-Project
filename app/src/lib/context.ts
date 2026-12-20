// What every screen needs (the state, who is acting, how to act) and how screens are
// addressed in the URL. The hash is the whole router: there is no server behind this app.
import type { Address } from 'viem'
import type { Snapshot } from './data'

export type View =
  | { name: 'list' }
  | { name: 'create' }
  | { name: 'judge' }
  /** `milestone` scrolls the page to that milestone once it is on screen. */
  | { name: 'campaign'; id: bigint; milestone?: number }

export type Ctx = {
  snap: Snapshot
  me: Address
  busy: boolean
  run: (action: () => Promise<unknown>, done?: string) => Promise<void>
  go: (view: View) => void
}

export const ROUTES = { list: '#', create: '#create', judge: '#judge' } as const

export const campaignPath = (id: bigint, milestone?: number) =>
  `c/${id}${milestone === undefined ? '' : `/m/${milestone}`}`

export function readView(): View {
  const hash = location.hash.slice(1)
  if (hash === 'create' || hash === 'judge') return { name: hash }
  if (hash.startsWith('c/')) {
    const [id, mark, milestone] = hash.slice(2).split('/')
    try {
      return {
        name: 'campaign',
        id: BigInt(id),
        ...(mark === 'm' && milestone ? { milestone: Number(milestone) } : {}),
      }
    } catch {
      return { name: 'list' }
    }
  }
  return { name: 'list' }
}

export function viewPath(view: View): string {
  if (view.name === 'campaign') return campaignPath(view.id)
  if (view.name === 'list') return ''
  return view.name
}
