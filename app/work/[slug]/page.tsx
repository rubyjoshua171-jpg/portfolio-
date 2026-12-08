import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { Content } from 'v0-cms/react'
import { ProjectArtwork } from '@/components/project-artwork'
import { SiteNavigation } from '@/components/site-navigation'
import { cms } from '@/lib/cms'

export async function generateStaticParams() {
  const projects = await cms.getEntries('projects')
  return projects.filter((project) => project.data.status === 'published').map((project) => ({ slug: project.slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params
  const project = await cms.getEntry('projects', slug)
  if (!project || project.data.status !== 'published') return { title: 'Project not found' }
  return { title: `${project.title} — Ruby Joshua`, description: project.data.description }
}

export default async function CaseStudyPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const [project, projects] = await Promise.all([cms.getEntry('projects', slug), cms.getEntries('projects')])
  if (!project || project.data.status !== 'published') notFound()

  const publishedProjects = projects.filter((item) => item.data.status === 'published').sort((a, b) => a.data.order - b.data.order)
  const currentIndex = publishedProjects.findIndex((item) => item.slug === project.slug)
  const nextProject = publishedProjects[(currentIndex + 1) % publishedProjects.length]

  return (
    <>
      <SiteNavigation caseStudy />
      <main className="case-page">
        <section className="case-hero section-shell">
          <Link className="back-link" href="/#work">← Back to selected work</Link>
          <p className="eyebrow">CASE STUDY <span>/</span> {project.data.category}</p>
          <h1>{project.title}</h1>
          <p className="case-intro">{project.data.description}</p>
          <div className="case-meta-row"><div><span>PROJECT TYPE</span><p>{project.data.category}</p></div><div><span>MY ROLE</span><p>{project.data.role}</p></div><div><span>TOOLS</span><p>{project.data.tools.join(' · ')}</p></div></div>
          <div className="case-art-wrap"><ProjectArtwork slug={project.slug} title={project.title} /></div>
        </section>
        <section className="case-process section-shell" aria-labelledby="case-process-title">
          <div className="case-process-heading"><p className="eyebrow">THE MESS</p><h2 id="case-process-title">A problem before<br />a polished interface.</h2></div>
          <div className="case-process-grid"><article><span>01 / THE FRICTION</span><p>{project.data.problem}</p></article><b aria-hidden="true">→</b><article><span>02 / THE DIRECTION</span><p>{project.data.description}</p></article></div>
        </section>
        <article className="case-content section-shell">
          <div className="case-content-aside"><p className="eyebrow">THE STORY</p><span>From the first question<br />to a clearer experience.</span></div>
          <div>
            <Content markdown={project.body} className="cms-markdown case-markdown" />
            {project.data.nextStep && <section className="case-next-step"><p className="eyebrow">WHAT I&apos;D DO NEXT</p><p>{project.data.nextStep}</p></section>}
          </div>
        </article>
        <section className="case-next section-shell">
          <p className="eyebrow">KEEP EXPLORING</p>
          <div className="case-next-row"><h2>Another question,<br /><em>another possibility.</em></h2><Link className="button button-outline" href={`/work/${nextProject.slug}`}>Next: {nextProject.title} <span aria-hidden="true">↗</span></Link></div>
          <Link className="back-link" href="/#work">← Return to all projects</Link>
        </section>
      </main>
    </>
  )
}
