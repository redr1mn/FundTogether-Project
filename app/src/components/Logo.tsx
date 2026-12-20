// The lockup lives once, in public/, and is served at /fundtogether-logo.svg. It is inlined
// into the page rather than used as <img>: the wordmark is live text set in Inter, and an SVG
// loaded as an image cannot see the page's fonts, so it would fall back to a system font.
// The file's <text> carries textLength: set in Inter the wordmark is longer than the room the
// viewBox allots it, and its last letter would clip.
// Loaded through the `virtual:fundtogether-logo` plugin in vite.config.ts to avoid Vite's
// warning about importing directly from /public/.
import logo from 'virtual:fundtogether-logo'

export function Logo() {
  if (!logo) return <span className="brand-word">FundTogether</span>
  return (
    <span className="logo" role="img" aria-label="FundTogether" dangerouslySetInnerHTML={{ __html: logo }} />
  )
}
