import { gsap } from './gsap'

export function revealElements(root: HTMLElement | null, selector = '[data-reveal]') {
  if (!root) return
  root.querySelectorAll<HTMLElement>(selector).forEach((element) => {
    gsap.fromTo(
      element,
      { clipPath: 'inset(12% 6% 12% 6%)', opacity: 0 },
      {
        clipPath: 'inset(0% 0% 0% 0%)',
        opacity: 1,
        duration: 1.4,
        ease: 'power3.out',
        scrollTrigger: { trigger: element, start: 'top 88%', once: true },
      },
    )
  })
}

export function parallaxElements(root: HTMLElement | null, selector = '[data-parallax]') {
  if (!root) return
  root.querySelectorAll<HTMLElement>(selector).forEach((element) => {
    gsap.fromTo(
      element,
      { yPercent: -7 },
      {
        yPercent: 7,
        ease: 'none',
        scrollTrigger: {
          trigger: element.parentElement ?? element,
          start: 'top bottom',
          end: 'bottom top',
          scrub: true,
        },
      },
    )
  })
}
