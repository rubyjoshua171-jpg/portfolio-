'use client'

import { useState } from 'react'

export type Certificate = {
  slug: string
  title: string
  description: string
  issuer?: string
  area: string
  issued?: string
  whyItMatters: string
  certificateUrl?: string
}

const areas = ['All', 'Cloud and data', 'Security and AI', 'Development', 'Business']

export function CertificateWall({ certificates }: { certificates: Certificate[] }) {
  const [area, setArea] = useState('All')
  const [open, setOpen] = useState<string | null>(null)
  const shown = area === 'All' ? certificates : certificates.filter((certificate) => certificate.area === area)

  return (
    <div className="certificate-wall">
      <div className="certificate-filters" role="group" aria-label="Filter certificates by area">
        {areas.map((name) => {
          const count = name === 'All' ? certificates.length : certificates.filter((certificate) => certificate.area === name).length
          return (
            <button type="button" key={name} aria-pressed={area === name} onClick={() => { setArea(name); setOpen(null) }}>
              {name}<span>{count}</span>
            </button>
          )
        })}
      </div>
      <ul className="certificate-grid" aria-live="polite">
        {shown.map((certificate, index) => {
          const isOpen = open === certificate.slug
          return (
            <li key={`${area}-${certificate.slug}`} className={`certificate-card ${isOpen ? 'is-open' : ''}`} data-area={certificate.area} style={{ animationDelay: `${index * 45}ms` }}>
              <button type="button" className="certificate-face" aria-expanded={isOpen} onClick={() => setOpen(isOpen ? null : certificate.slug)}>
                <span className="certificate-top">
                  <span className="certificate-area">{certificate.area}</span>
                  {certificate.issued && <span className="certificate-date">{certificate.issued}</span>}
                </span>
                <span className="certificate-title">{certificate.title}</span>
                {certificate.issuer && <span className="certificate-issuer">{certificate.issuer}</span>}
                <span className="certificate-toggle" aria-hidden="true">{isOpen ? '−' : '+'}</span>
              </button>
              <div className="certificate-details" hidden={!isOpen}>
                <p>{certificate.description}</p>
                <p className="certificate-why"><strong>Why it matters</strong>{certificate.whyItMatters}</p>
                {certificate.certificateUrl && (
                  <a href={certificate.certificateUrl} target="_blank" rel="noreferrer">View certificate <span aria-hidden="true">↗</span></a>
                )}
              </div>
            </li>
          )
        })}
      </ul>
    </div>
  )
}
