'use client'

import { useEffect, useRef, useState, type CSSProperties, type PointerEvent as ReactPointerEvent } from 'react'

type Idea = { problem: string; project: string; href: string; position: string; depth: number; isNew?: boolean }
type Offset = { x: number; y: number }

const ideas: Idea[] = [
  { problem: 'Where do I click?', project: 'LearnBuilder', href: '#learnbuilder', position: 'note-one', depth: 10 },
  { problem: 'Fractions are scary.', project: 'Mathonaut', href: '#mathonaut', position: 'note-two', depth: -8 },
  { problem: 'Too many spreadsheets.', project: 'StaffTrack', href: '#stafftrack', position: 'note-three', depth: 6 },
  { problem: 'Learning should feel personal.', project: 'Neuronest', href: '#neuronest', position: 'note-four', depth: -12 },
  { problem: 'What can I cook tonight?', project: 'PantrySwap', href: '#pantryswap', position: 'note-five', depth: 16, isNew: true },
]

export function IdeaTangle() {
  const [untangled, setUntangled] = useState(false)

  const touched = useRef(false)
  const boardRef = useRef<HTMLDivElement>(null)
  const [offsets, setOffsets] = useState<Record<string, Offset>>({})
  const [dragging, setDragging] = useState<string | null>(null)
  const drag = useRef<{ project: string; startX: number; startY: number; origin: Offset; moved: boolean } | null>(null)
  const justDragged = useRef(false)

  const handleBoardMove = (event: ReactPointerEvent<HTMLDivElement>) => {
    const board = boardRef.current
    if (!board || event.pointerType !== 'mouse') return
    const rect = board.getBoundingClientRect()
    board.style.setProperty('--mx', (((event.clientX - rect.left) / rect.width) * 2 - 1).toFixed(3))
    board.style.setProperty('--my', (((event.clientY - rect.top) / rect.height) * 2 - 1).toFixed(3))
  }

  const handleBoardLeave = () => {
    boardRef.current?.style.setProperty('--mx', '0')
    boardRef.current?.style.setProperty('--my', '0')
  }

  const startDrag = (project: string) => (event: ReactPointerEvent<HTMLAnchorElement>) => {
    if (event.pointerType === 'touch' || event.button !== 0) return
    event.currentTarget.setPointerCapture(event.pointerId)
    drag.current = { project, startX: event.clientX, startY: event.clientY, origin: offsets[project] ?? { x: 0, y: 0 }, moved: false }
  }

  const moveDrag = (event: ReactPointerEvent<HTMLAnchorElement>) => {
    const current = drag.current
    if (!current) return
    const dx = event.clientX - current.startX
    const dy = event.clientY - current.startY
    if (!current.moved && Math.hypot(dx, dy) < 5) return
    if (!current.moved) { current.moved = true; setDragging(current.project); touched.current = true }
    setOffsets((all) => ({ ...all, [current.project]: { x: current.origin.x + dx, y: current.origin.y + dy } }))
  }

  const endDrag = () => {
    if (drag.current?.moved) justDragged.current = true
    drag.current = null
    setDragging(null)
  }

  const toggleTangle = () => {
    touched.current = true
    setOffsets({})
    setUntangled((value) => !value)
  }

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
    <div ref={boardRef} className={`idea-tangle ${untangled ? 'is-untangled' : ''} ${dragging ? 'is-dragging' : ''}`} onPointerMove={handleBoardMove} onPointerLeave={handleBoardLeave}>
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
          <a
            className={`idea-note ${idea.position} ${dragging === idea.project ? 'is-grabbed' : ''}`}
            href={idea.href}
            key={idea.problem}
            draggable={false}
            aria-label={`${idea.project}: ${idea.problem}`}
            style={{ '--dx': `${offsets[idea.project]?.x ?? 0}px`, '--dy': `${offsets[idea.project]?.y ?? 0}px`, '--depth': idea.depth } as CSSProperties}
            onPointerDown={startDrag(idea.project)}
            onPointerMove={moveDrag}
            onPointerUp={endDrag}
            onPointerCancel={endDrag}
            onClick={(event) => {
              if (justDragged.current) { event.preventDefault(); justDragged.current = false; return }
              setUntangled(true)
            }}
          >
            {idea.isNew && <i className="note-badge">New</i>}
            <span className="problem-note">{idea.problem}</span>
            <span className="project-note">{idea.project}<b aria-hidden="true">↗</b></span>
          </a>
        ))}
      </div>
      <button className="untangle-button" type="button" aria-pressed={untangled} onClick={toggleTangle}>
        {untangled ? 'Tangle the ideas' : 'Untangle the ideas'} <span aria-hidden="true">↗</span>
      </button>
      <p className="tangle-caption">A small question can change the whole interface. <span>Drag the notes around.</span></p>
    </div>
  )
}
