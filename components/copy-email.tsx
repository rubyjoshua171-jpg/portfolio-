'use client'

import { useState } from 'react'

export function CopyEmail({ email }: { email: string }) {
  const [copied, setCopied] = useState(false)
  const [message, setMessage] = useState('')

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(email)
      setCopied(true)
      setMessage('Email copied to clipboard.')
    } catch {
      const fallback = document.createElement('textarea')
      fallback.value = email
      fallback.setAttribute('readonly', '')
      fallback.style.position = 'fixed'
      fallback.style.opacity = '0'
      document.body.appendChild(fallback)
      fallback.select()
      const succeeded = document.execCommand('copy')
      fallback.remove()
      setCopied(succeeded)
      setMessage(succeeded ? 'Email copied to clipboard.' : `Copy was blocked. Select ${email} from the link above.`)
    }
  }

  return (
    <div className="copy-email-wrap">
      <a className="contact-email" href={`mailto:${email}`}>{email}<span aria-hidden="true">↗</span></a>
      <button className="copy-email-button" type="button" onClick={copyEmail}>{copied ? 'Copied ✓' : 'Copy email'}</button>
      {message && <span className="copy-status" role="status">{message}</span>}
    </div>
  )
}
