'use client'

import { useState } from 'react'

export function ProjectArtwork({ slug, title }: { slug: string; title: string }) {
  const [fraction, setFraction] = useState(2)
  const [quizBuilt, setQuizBuilt] = useState(false)
  const [pantryQuery, setPantryQuery] = useState('')

  return (
    <div className={`project-artwork artwork--${slug}`} role="group" aria-label={`${title} interface concept preview`}>
      {slug === 'mathonaut' && (
        <div className="math-preview">
          <div className="preview-topline"><span>MISSION 04</span><span>FRACTION LAB</span></div>
          <p className="math-question">How much of the night sky is <em>yours?</em></p>
          <div className="fraction-equation"><span>{fraction}</span><i aria-hidden="true">/</i><span>8</span><b>=</b><strong>{fraction === 4 ? '½' : `${fraction}/8`}</strong></div>
          <div className="fraction-bar" aria-hidden="true"><span style={{ width: `${fraction * 12.5}%` }} /></div>
          <label className="fraction-control">Adjust the shaded fraction
            <input type="range" min="1" max="7" value={fraction} onChange={(event) => setFraction(Number(event.target.value))} aria-label="Adjust the shaded fraction" />
          </label>
          <div className="math-foot"><span>ONE SMALL STEP</span><span>KEEP EXPLORING ↗</span></div>
        </div>
      )}
      {slug === 'neuronest' && (
        <div className={`neuro-preview ${quizBuilt ? 'quiz-built' : ''}`}>
          <div className="preview-topline"><span>NEURONEST</span><span>ACTIVITY STUDIO</span></div>
          <p className="neuro-title">Make learning<br /><em>click.</em></p>
          <div className="neuron-map" aria-hidden="true"><i /><i /><i /><i /><i /><span /><span /><span /><span /></div>
          <div className="neuro-footer"><span>{quizBuilt ? '3 activity ideas ready' : 'A new way to explore'}</span><button type="button" onClick={() => setQuizBuilt((ready) => !ready)} aria-pressed={quizBuilt}>{quizBuilt ? 'Reset preview' : 'Build a quiz'} <b aria-hidden="true">↗</b></button></div>
        </div>
      )}
      {slug === 'stafftrack' && (
        <div className="staff-preview">
          <div className="preview-topline"><span>STAFFTRACK</span><span>PEOPLE, IN FOCUS</span></div>
          <div className="staff-window"><div className="staff-window-top"><span>Good morning</span><i /><i /><i /></div><div className="staff-greeting">A clearer view<br /><em>of your team.</em></div><div className="staff-dashboard"><div className="staff-side"><b /><i /><i /><i /><i /></div><div className="staff-main"><span>YOUR PEOPLE</span><div className="staff-person"><i />People overview <b>↗</b></div><div className="staff-person"><i />Upcoming meetings <b>↗</b></div><div className="staff-person"><i />Contracts & details <b>↗</b></div></div></div></div>
        </div>
      )}
      {slug === 'fitfuel' && (
        <div className="fit-preview">
          <div className="preview-topline"><span>FITFUEL</span><span>A GENTLER DAILY RHYTHM</span></div>
          <div className="fit-greeting">Small wins<br /><em>add up.</em></div>
          <div className="fit-content"><div className="fit-card"><span>TODAY&apos;S RHYTHM</span><div className="fit-bars"><i /><i /><i /><i /><i /><i /><i /></div><p>A little at a time.</p></div><div className="fit-note"><b>Keep it kind.</b><span>Your pace is still progress.</span></div></div>
        </div>
      )}
      {slug === 'pantryswap' && (
        <div className="pantry-preview">
          <div className="preview-topline"><span>PANTRYSWAP</span><span>SEARCH ANY RECIPE</span></div>
          <p className="pantry-heading">Cook with what<br /><em>you already have.</em></p>
          <div className="pantry-search"><span aria-hidden="true">⌕</span>{pantryQuery || 'What would you like to cook?'}</div>
          <div className="pantry-chips">
            {['Pasta', 'Tomatoes', 'Garlic', 'Spinach'].map((item) => (
              <button type="button" key={item} aria-pressed={pantryQuery === item} onClick={() => setPantryQuery((current) => (current === item ? '' : item))}>{item}</button>
            ))}
          </div>
        </div>
      )}
      {slug === 'learnbuilder' && (
        <div className="learn-preview">
          <div className="preview-topline"><span>LEARNBUILDER</span><span>ACTIVITY DESIGN</span></div>
          <p className="learn-heading">The future of<br /><em>learning is personal.</em></p>
          <div className="learn-card"><span>START WITH A GOAL</span><b>What would you like learners to understand?</b><i aria-hidden="true">↗</i></div>
          <div className="learn-steps"><span className="step-active">Learning goal</span><span>Activity</span><span>Preview</span></div>
        </div>
      )}
    </div>
  )
}
