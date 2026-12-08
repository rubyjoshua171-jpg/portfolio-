import Link from 'next/link'

export default function NotFound() {
  return (
    <main className="not-found section-shell">
      <p className="eyebrow">404 / Page not found</p>
      <h1>This one doesn&apos;t <em>make sense</em> yet.</h1>
      <p>The page may have moved, or the link has a typo.</p>
      <Link className="button button-primary" href="/">Back to the portfolio <span aria-hidden="true">↗</span></Link>
    </main>
  )
}
