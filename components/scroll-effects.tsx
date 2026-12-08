'use client'

import { useEffect } from 'react'

export function ScrollEffects() {
  useEffect(() => {
    const root = document.documentElement
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reducedMotion || !('IntersectionObserver' in window)) return

    root.classList.add('has-scroll-reveals')
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return
        entry.target.classList.add('is-visible')
        observer.unobserve(entry.target)
      })
    }, { threshold: 0.12, rootMargin: '0px 0px -32px 0px' })

    document.querySelectorAll('[data-reveal]').forEach((element, index) => {
      const delay = Math.min(index % 4, 3) * 80
      element.setAttribute('style', `--reveal-delay: ${delay}ms`)
      observer.observe(element)
    })

    return () => {
      observer.disconnect()
      root.classList.remove('has-scroll-reveals')
    }
  }, [])

  return null
}
