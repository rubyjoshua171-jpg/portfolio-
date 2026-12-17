import Image from 'next/image'
import Link from 'next/link'
import { Content } from 'v0-cms/react'
import { CertificateWall } from '@/components/certificate-wall'
import { CopyEmail } from '@/components/copy-email'
import { IdeaTangle } from '@/components/idea-tangle'
import { ProjectArtwork } from '@/components/project-artwork'
import { SiteNavigation } from '@/components/site-navigation'
import { ScrollEffects } from '@/components/scroll-effects'
import { PortfolioLab } from '@/components/portfolio-lab'
import { cms } from '@/lib/cms'

export default async function HomePage() {
  const [profile, projectEntries, skillEntries, historyEntries, certificateEntries] = await Promise.all([
    cms.getEntry('site', 'portfolio'),
    cms.getEntries('projects'),
    cms.getEntries('skills'),
    cms.getEntries('history'),
    cms.getEntries('certifications'),
  ])

  if (!profile || profile.data.status !== 'published') return null

  const projects = projectEntries.filter((project) => project.data.status === 'published').sort((a, b) => a.data.order - b.data.order)
  const skills = skillEntries.filter((skill) => skill.data.status === 'published').sort((a, b) => a.data.order - b.data.order)
  const history = historyEntries.filter((item) => item.data.status === 'published').sort((a, b) => a.data.order - b.data.order)
  const certificates = certificateEntries
    .filter((item) => item.data.status === 'published')
    .sort((a, b) => a.data.order - b.data.order)
    .map((item) => ({ slug: item.slug, title: item.title, description: item.data.description ?? '', issuer: item.data.issuer, area: item.data.area, issued: item.data.issued, whyItMatters: item.data.whyItMatters, certificateUrl: item.data.certificateUrl }))
  const person = profile.data
  const tools = Array.from(new Set(projects.flatMap((project) => project.data.tools)))

  return (
    <>
      <ScrollEffects />
      <SiteNavigation />
      <main id="top">
        <section className="hero section-shell" aria-labelledby="hero-title">
          <div className="hero-meta"><span>INDEPENDENT THINKER / CAPE TOWN, SA</span><span><i className="availability-dot" /> AVAILABLE FOR GOOD QUESTIONS</span></div>
          <div className="hero-grid">
            <div className="hero-copy">
              <p className="eyebrow">{person.role}{' / '}{person.location}</p>
              <h1 id="hero-title"><span className="hero-line">{person.heroHeading}</span><span className="hero-line hero-line-accent"><em>{person.heroAccent}</em></span></h1>
              <p className="hero-intro">{person.heroIntro}</p>
              <div className="hero-actions"><a className="button button-primary" href="#work">See my work <span aria-hidden="true">↘</span></a><a className="button button-outline" href="#about">A little about me <span aria-hidden="true">↗</span></a></div>
              <p className="hero-signoff">Curiosity <span>→</span> clarity <span>→</span> a better experience</p>
            </div>
            <IdeaTangle />
          </div>
          <a className="scroll-cue" href="#work"><span className="scroll-cue-line" /><span>SCROLL TO EXPLORE</span></a>
        </section>

        <div className="tool-strip" aria-label={`Tools and strengths: ${tools.join(', ')}`}>
          <div className="tool-track" aria-hidden="true">
            {[0, 1].map((copy) => <ul key={copy}>{tools.map((tool) => <li key={tool}>{tool}</li>)}</ul>)}
          </div>
        </div>

        <section className="work-section section-shell" id="work" aria-labelledby="work-title">
          <div className="section-intro" data-reveal>
            <div><p className="eyebrow">A few things I&apos;ve been thinking about</p><h2 id="work-title">Problems, turned<br />into <em>possibility.</em></h2></div>
            <p className="section-aside">Each project starts with a real question. Here&apos;s what happens when I follow it through.</p>
          </div>
          <div className="project-list">
            {projects.map((project, index) => (
              <article className={`project-panel ${index % 2 ? 'project-panel-reverse' : ''}`} id={project.slug} key={project.slug} data-reveal>
                <div className="project-visual-link">
                  <ProjectArtwork slug={project.slug} title={project.title} />
                </div>
                <div className="project-story">
                  <p className="project-category">{String(project.data.order).padStart(2, '0')} <span>/</span> {project.data.category}</p>
                  <h3>{project.title}</h3>
                  <p className="project-problem">{project.data.problem}</p>
                  <p className="project-description">{project.data.description}</p>
                  <dl className="project-meta-list"><div><dt>MY ROLE</dt><dd>{project.data.role}</dd></div><div><dt>TOOLS</dt><dd>{project.data.tools.join(' · ')}</dd></div></dl>
                  <div className="project-links"><Link href={`/work/${project.slug}`}>Read case study <span aria-hidden="true">↗</span></Link>{project.data.liveUrl && <a href={project.data.liveUrl} target="_blank" rel="noreferrer">Try it live <span aria-hidden="true">↗</span></a>}</div>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="about" className="about-section section-shell" aria-labelledby="about-title">
          <div className="about-heading" data-reveal><p className="eyebrow">A little about the person behind the pixels</p><h2 id="about-title">Thoughtful by nature.<br /><em>Curious by design.</em></h2></div>
          <div className="about-grid">
            <div className="portrait-wrap" data-reveal><Image src="/images/ruby-joshua.jpg" alt="Portrait of Ruby Joshua with long dark hair and a black blouse." width={1366} height={1822} sizes="(max-width: 760px) 100vw, 43vw" /></div>
            <div className="about-copy" data-reveal>
              <p className="about-lead">{person.aboutLead}</p>
              <Content markdown={person.aboutBody} className="cms-markdown about-body" />
              <div className="principles-list" aria-label="Design principles">
                {person.principles.map((principle, index) => <article className="principle" key={principle.headline} data-reveal><span>0{index + 1}</span><div><h3>{principle.headline}</h3><p>{principle.description}</p></div></article>)}
              </div>
              <aside className="currently-box"><p className="eyebrow">CURRENTLY</p><dl><div><dt>Learning</dt><dd>{person.currentlyLearning}</dd></div><div><dt>Building</dt><dd>{person.currentlyBuilding}</dd></div><div><dt>Looking for</dt><dd>{person.lookingFor}</dd></div></dl></aside>
            </div>
          </div>
        </section>

        <section id="journey" className="journey-section section-shell" aria-labelledby="journey-title">
          <div className="section-intro" data-reveal><div><p className="eyebrow">The toolkit & the timeline</p><h2 id="journey-title">Good work is<br />a <em>team sport.</em></h2></div><p className="section-aside">Skills grow through practice. These are some of the ways I put mine to work.</p></div>
          <div className="journey-grid">
            <div className="skills-column"><p className="small-label">WHAT I BRING</p><div className="skills-grid">{skills.map((skill, index) => <Link className="skill-card" key={skill.slug} href={`#${skill.data.project}`} data-reveal><span className="skill-index">0{index + 1}</span><h3>{skill.title}</h3><p>{skill.data.description}</p><span className="skill-proof">{skill.data.proof}</span><span className="skill-arrow" aria-hidden="true">↗</span></Link>)}</div></div>
            <div className="history-column"><p className="small-label">A LITTLE HISTORY</p><ol className="history-list" data-reveal>{history.map((item) => <li className="history-item" key={item.slug} data-reveal><span className="history-date">{item.data.dateRange}</span><div><h3>{item.data.role}</h3><p>{item.data.organisation}</p><p className="history-description">{item.data.description}</p></div></li>)}</ol></div>
          </div>
        </section>

        <section id="certificates" className="certificates-section section-shell" aria-labelledby="certificates-title">
          <div className="section-intro" data-reveal><div><p className="eyebrow">Always learning</p><h2 id="certificates-title">{certificates.length} certificates,<br />one <em>curious mind.</em></h2></div><p className="section-aside">Cloud, security, AI, code and business. Tap any certificate to see what it taught me and why it matters.</p></div>
          <CertificateWall certificates={certificates} />
        </section>

        <PortfolioLab />

        <section id="contact" className="contact-section section-shell" aria-labelledby="contact-title">
          <p className="eyebrow" data-reveal>ONE LAST THING</p><h2 id="contact-title" data-reveal>Got something that<br /><em>doesn&apos;t make sense yet?</em></h2>
          <p className="contact-note" data-reveal>Tell me what you&apos;re working through. I&apos;d love to help make it clearer.</p>
          <div className="contact-actions" data-reveal><CopyEmail email={person.email} /></div>
          <div className="contact-topics" data-reveal>
            <span>Start with:</span>
            {['A project idea', 'A job or internship', 'Just saying hello'].map((topic) => <a key={topic} href={`mailto:${person.email}?subject=${encodeURIComponent(topic)}`}>{topic}</a>)}
          </div>
          <div className="contact-socials">{person.linkedIn && <a href={person.linkedIn} target="_blank" rel="noreferrer">LinkedIn <span aria-hidden="true">↗</span></a>}{person.github && <a href={person.github} target="_blank" rel="noreferrer">GitHub <span aria-hidden="true">↗</span></a>}</div>
          <footer className="site-footer"><span>{person.title} © {new Date().getFullYear()}</span><a href="#top">Back to the top ↑</a><span>Made with curiosity & care</span></footer>
        </section>
      </main>
    </>
  )
}
