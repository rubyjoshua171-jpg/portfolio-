'use client'

import { useEffect, useRef, useState } from 'react'

type Idea = { problem: string; project: string; href: string; position: string }

const ideas: Idea[] = [
  { problem: 'Where do I click?', project: 'LearnBuilder', href: '#learnbuilder', position: 'note-one' },
  { problem: 'Fractions are scary.', project: 'Mathonaut', href: '#mathonaut', position: 'note-two' },
  { problem: 'Too many spreadsheets.', project: 'StaffTrack', href: '#stafftrack', position: 'note-three' },
  { problem: 'Learning should feel personal.', project: 'Neuronest', href: '#neuronest', position: 'note-four' },
]

export function IdeaTangle() {
  const [untangled, setUntangled] = useState(false)

  const touched = useRef(false)

  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reducedMotion) {
      setUntangled(true)
      return
    }

    const reveal = () => {
      if (window.scrollY <= 48) return
      setUntangled(true)
      window.removeEventListener('scroll', reveal)
    }

    if (window.scrollY > 48) {
      setUntangled(true)
      return
    }

    window.addEventListener('scroll', reveal, { passive: true })
    const timer = window.setTimeout(() => { if (!touched.current) setUntangled(true) }, 3200)
    return () => {
      window.clearTimeout(timer)
      window.removeEventListener('scroll', reveal)
    }
  }, [])

  return (
    <div className={`idea-tangle ${untangled ? 'is-untangled' : ''}`}>
      <svg className="tangle-lines" viewBox="0 0 600 500" role="img" aria-label="A tangle of lines becoming clear pathways">
        <g className="threads">
          <path d="M55 80 C470 420 90 420 510 70 C400 30 130 480 80 120 C240 35 490 460 520 180 C300 25 30 300 500 440" />
          <path d="M35 350 C450 20 140 80 540 390 C370 500 90 200 420 45 C540 240 65 450 65 150" />
          <path d="M85 60 C150 470 430 45 510 440 C240 470 50 60 540 220 C300 480 120 40 280 460" />
          <path d="M50 220 C430 40 190 500 500 90 C470 430 100 60 520 350 C280 100 90 380 420 480" />
          <path d="M100 460 C420 50 50 170 480 420 C260 380 240 60 540 100 C410 260 110 120 320 460" />
        </g>
        <g className="clear-paths">
          <path d="M60 80 H540 M60 190 H540 M60 300 H540 M60 410 H540" />
          <path d="M90 55 V445 M230 55 V445 M370 55 V445 M510 55 V445" />
        </g>
      </svg>
      <div className="idea-notes" aria-label="Questions becoming projects">
        {ideas.map((idea) => (
          <a className={`idea-note ${idea.position}`} href={idea.href} key={idea.problem} onClick={() => setUntangled(true)}>
            <span className="problem-note">{idea.problem}</span>
            <span className="project-note">{idea.project}<b aria-hidden="true">↗</b></span>
          </a>
        ))}
      </div>
      <button className="untangle-button" type="button" aria-pressed={untangled} onClick={() => { touched.current = true; setUntangled((value) => !value) }}>
        {untangled ? 'Tangle the ideas' : 'Untangle the ideas'} <span aria-hidden="true">↗</span>
      </button>
      <p className="tangle-caption">A small question can change the whole interface.</p>
    </div>
  )
}
