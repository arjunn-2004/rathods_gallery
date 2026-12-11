'use client'

import { useCallback, useState } from 'react'
import { About } from './about'
import { CameraShowcase } from './camera-showcase'
import { Contact } from './contact'
import { Footer } from './footer'
import { GimbalShowcase } from './gimbal-showcase'
import { Hero } from './hero'
import { LensCarousel } from './lens-carousel'
import { Navbar } from './navbar'
import { PortfolioGallery } from './portfolio-gallery'
import { Services } from './services'
import { ShutterIntro } from './shutter-intro'
import { SmoothScroll } from './smooth-scroll'
import { WhatsAppButton } from './whatsapp-button'

export function SiteShell() {
  const [introComplete, setIntroComplete] = useState(false)
  const handleIntroComplete = useCallback(() => setIntroComplete(true), [])

  return (
    <>
      <SmoothScroll />
      <Navbar visible={introComplete} />
      <main>
        <ShutterIntro onComplete={handleIntroComplete}>
          <Hero ready={introComplete} />
        </ShutterIntro>
        <PortfolioGallery />
        <Services />
        <section id="equipment" aria-labelledby="equipment-heading" className="bg-black">
          <h2 id="equipment-heading" className="sr-only">
            Equipment
          </h2>
          <CameraShowcase />
          <LensCarousel />
          <GimbalShowcase />
        </section>
        <About />
        <Contact />
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  )
}
