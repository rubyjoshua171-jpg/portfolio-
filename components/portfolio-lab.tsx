"use client"

import { useMemo, useState } from 'react'

const niches: Record<string, string[]> = {
  "Beauty brand": ["a five-minute morning routine", "the story behind a signature product", "a real customer transformation"],
  "Local business": ["the person behind the counter", "a customer favourite", "a day before opening"],
  "Tech product": ["the problem nobody talks about", "a feature that saves time", "the first person who tried it"],
  "Fashion label": ["one outfit styled three ways", "the detail that makes it special", "a behind-the-scenes fitting"],
  "Restaurant": ["the dish everyone comes back for", "the chef's favourite ingredient", "a plate from prep to table"],
}
const hooks = ["The detail most people miss about", "Here's the story behind", "We made this because", "POV: you finally found", "Three things I wish I knew about"]
const endings = ["Save this for later and tell me what you think.", "Send this to someone who would love it.", "Follow along for the next chapter.", "Explore the full story through the link in bio."]

function makeQuestion() {
  const a = Math.floor(Math.random() * 12) + 3
  const b = Math.floor(Math.random() * 9) + 2
  return { a, b, answer: a * b }
}

export function PortfolioLab() {
  const [question, setQuestion] = useState(makeQuestion)
  const [answer, setAnswer] = useState("")
  const [feedback, setFeedback] = useState("")
  const [streak, setStreak] = useState(0)
  const [niche, setNiche] = useState("Beauty brand")
  const [idea, setIdea] = useState("")
  const [copied, setCopied] = useState(false)

  const prompt = useMemo(() => {
    const subjects = niches[niche]
    return subjects[Math.floor(Math.random() * subjects.length)]
  }, [niche, idea])

  function checkAnswer() {
    if (!answer.trim()) return
    if (Number(answer) === question.answer) {
      setStreak((value) => value + 1)
      setFeedback("Exactly right. Small steps make difficult things easier.")
    } else {
      setStreak(0)
      setFeedback(`Not quite. ${question.a} groups of ${question.b} make ${question.answer}. Try another one.`)
    }
  }

  function nextQuestion() {
    setQuestion(makeQuestion())
    setAnswer("")
    setFeedback("")
  }

  function generateIdea() {
    const subjects = niches[niche]
    const subject = subjects[Math.floor(Math.random() * subjects.length)]
    const hook = hooks[Math.floor(Math.random() * hooks.length)]
    const ending = endings[Math.floor(Math.random() * endings.length)]
    setIdea(`${hook} ${subject}.\n\nShow the detail, introduce the person or problem behind it, then finish with one honest takeaway.\n\n${ending}`)
    setCopied(false)
  }

  async function copyIdea() {
    if (!idea) return
    try {
      await navigator.clipboard.writeText(idea)
      setCopied(true)
    } catch {
      setCopied(false)
    }
  }

  return (
    <section className="lab-section section-shell" id="playground" aria-labelledby="lab-title">
      <div className="section-intro" data-reveal>
        <div><p className="eyebrow">A little something to try</p><h2 id="lab-title">Ideas are better<br />when they <em>move.</em></h2></div>
        <p className="section-aside">A tiny playground inspired by the things I love building: learning tools, useful interactions and stories that connect.</p>
      </div>
      <div className="lab-grid">
        <article className="lab-card lab-maths" data-reveal>
          <div className="lab-card-top"><span className="lab-index">01 / LEARNING</span><span className="lab-live">INTERACTIVE</span></div>
          <div className="lab-icon" aria-hidden="true">×</div>
          <p className="lab-kicker">A tiny maths challenge</p>
          <h3>Make the tricky<br />bits feel simple.</h3>
          <p className="lab-description">A small example of how I approach friendly, encouraging learning experiences.</p>
          <div className="math-question">{question.a} × {question.b} <span>= ?</span></div>
          <div className="lab-answer-row">
            <label className="sr-only" htmlFor="lab-answer">Your answer</label>
            <input id="lab-answer" inputMode="numeric" type="number" value={answer} onChange={(event) => setAnswer(event.target.value)} onKeyDown={(event) => { if (event.key === "Enter") checkAnswer() }} placeholder="Your answer" />
            <button type="button" className="lab-action" onClick={checkAnswer}>Check <span>↗</span></button>
          </div>
          <div className="lab-feedback" aria-live="polite">{feedback || "Have a go. There is no pressure to get it first time."}</div>
          <div className="lab-card-bottom"><span>Current streak: <strong>{streak}</strong></span><button type="button" onClick={nextQuestion}>New question ↻</button></div>
        </article>
        <article className="lab-card lab-creative" data-reveal>
          <div className="lab-card-top"><span className="lab-index">02 / STORYTELLING</span><span className="lab-live">IDEA GENERATOR</span></div>
          <div className="lab-icon" aria-hidden="true">✳</div>
          <p className="lab-kicker">A spark for your next post</p>
          <h3>Turn a simple idea<br />into a <em>story.</em></h3>
          <p className="lab-description">Choose a business type and generate a short-form video direction with a hook and a clear ending.</p>
          <label className="lab-select-label" htmlFor="lab-niche">Choose a starting point</label>
          <select id="lab-niche" value={niche} onChange={(event) => setNiche(event.target.value)}>
            {Object.keys(niches).map((item) => <option key={item}>{item}</option>)}
          </select>
          <div className="idea-output" aria-live="polite">{idea || "Your next idea is one click away. Choose a niche and let the creative process begin."}</div>
          <div className="lab-card-bottom"><button type="button" className="lab-generate" onClick={generateIdea}>Generate an idea ↗</button><button type="button" onClick={copyIdea} disabled={!idea}>{copied ? "Copied ✓" : "Copy idea"}</button></div>
        </article>
      </div>
    </section>
  )
}
