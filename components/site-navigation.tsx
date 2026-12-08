'use client'

import { useEffect, useState } from 'react'

const sections = [
  { id: 'work', label: 'Work' },
  { id: 'about', label: 'About' },
  { id: 'journey', label: 'Journey' },
  { id: 'contact', label: 'Contact' },
]

export function SiteNavigation({ caseStudy = false }: { caseStudy?: boolean }) {
  const [activeSection, setActiveSection] = useState('work')
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      const visible = entries.filter((entry) => entry.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0]
      if (visible) setActiveSection(visible.target.id)
    }, { rootMargin: '-24% 0px -62% 0px', threshold: [0, 0.2, 0.5, 0.8] })

    sections.forEach(({ id }) => {
      const section = document.getElementById(id)
      if (section) observer.observe(section)
    })

    return () => observer.disconnect()
  }, [])

  return (
    <header className="site-header">
      <a className="wordmark" href={caseStudy ? '/#top' : '#top'} aria-label="Ruby Joshua — home">
        <span className="wordmark-mark">RJ</span>
        <span className="wordmark-name">Ruby Joshua</span>
      </a>
      <button className="menu-toggle" type="button" aria-controls="site-navigation" aria-expanded={menuOpen} aria-label={menuOpen ? 'Close navigation' : 'Open navigation'} onClick={() => setMenuOpen((open) => !open)}>
        <span /><span />
      </button>
      <nav id="site-navigation" className={`site-nav ${menuOpen ? 'is-open' : ''}`} aria-label="Main navigation">
        {sections.map(({ id, label }, index) => (
          <a href={caseStudy ? `/#${id}` : `#${id}`} key={id} aria-current={activeSection === id ? 'location' : undefined} onClick={() => setMenuOpen(false)}>
            <span>{label}</span><small>0{index + 1}</small>
          </a>
        ))}
      </nav>
      <a className="header-contact" href={caseStudy ? '/#contact' : '#contact'}>Let&apos;s talk <span aria-hidden="true">↗</span></a>
    </header>
  )
}
