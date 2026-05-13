import { type RefObject, useEffect } from 'react'
import Lenis from 'lenis'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export function useGsapScroll(rootRef: RefObject<HTMLElement | null>) {
  useEffect(() => {
    if (!rootRef.current) return

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const nav = document.querySelector<HTMLElement>('[data-nav]')
    let lenis: Lenis | undefined
    let frameId = 0

    const setNavState = () => {
      nav?.classList.toggle('is-scrolled', window.scrollY > 24)
    }

    setNavState()
    window.addEventListener('scroll', setNavState, { passive: true })

    if (!prefersReducedMotion) {
      lenis = new Lenis({
        lerp: 0.08,
        wheelMultiplier: 0.9,
      })

      const raf = (time: number) => {
        lenis?.raf(time)
        frameId = requestAnimationFrame(raf)
      }

      frameId = requestAnimationFrame(raf)
      lenis.on('scroll', ScrollTrigger.update)
    }

    const ctx = gsap.context(() => {
      gsap.from('.hero-title-word', {
        opacity: 0,
        y: prefersReducedMotion ? 0 : 28,
        duration: prefersReducedMotion ? 0.01 : 0.8,
        ease: 'power3.out',
        stagger: prefersReducedMotion ? 0 : 0.05,
      })

      gsap.from('.hero-tagline-word, .hero-eyebrow, .hero-actions', {
        opacity: 0,
        y: prefersReducedMotion ? 0 : 22,
        duration: prefersReducedMotion ? 0.01 : 0.8,
        ease: 'power3.out',
        stagger: prefersReducedMotion ? 0 : 0.05,
        delay: prefersReducedMotion ? 0 : 0.18,
      })

      gsap.utils.toArray<HTMLElement>('.reveal').forEach((element) => {
        gsap.to(element, {
          opacity: 1,
          y: 0,
          duration: prefersReducedMotion ? 0.01 : 0.8,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: element,
            start: 'top 86%',
            once: true,
          },
        })
      })

      gsap.utils.toArray<HTMLElement>('.stagger-group').forEach((group) => {
        const items = Array.from(group.querySelectorAll<HTMLElement>('.stagger-item'))

        gsap.to(items, {
          opacity: 1,
          y: 0,
          duration: prefersReducedMotion ? 0.01 : 0.8,
          ease: 'power3.out',
          stagger: prefersReducedMotion ? 0 : 0.1,
          scrollTrigger: {
            trigger: group,
            start: 'top 88%',
            once: true,
          },
        })
      })

      // Parallax is capped at a subtle 12% movement and skipped for reduced motion.
      if (!prefersReducedMotion) {
        gsap.to('.parallax-layer', {
          yPercent: 12,
          ease: 'none',
          scrollTrigger: {
            trigger: '.hero',
            start: 'top top',
            end: 'bottom top',
            scrub: 0.7,
          },
        })
      }
    }, rootRef)

    return () => {
      ctx.revert()
      window.removeEventListener('scroll', setNavState)
      if (frameId) cancelAnimationFrame(frameId)
      lenis?.destroy()
    }
  }, [rootRef])
}
