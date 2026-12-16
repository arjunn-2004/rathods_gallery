'use client'

import { CAMERA } from '@/lib/equipment'
import { EquipmentViewer } from './equipment-viewer'
import { SectionBackdrop } from './section-backdrop'

export function CameraShowcase() {
  return (
    <div className="section-pad pb-0">
      <div className="section-inner">
        <header className="section-title-wrap flex flex-col justify-center pb-6">
          <SectionBackdrop label="EQUIPMENT" />
          <p className="eyebrow mb-4">Behind the frame</p>
          <h3 className="section-heading">The <span className="text-gold-metal">gear.</span></h3>
        </header>
        <div className="relative mx-auto grid max-w-6xl min-w-0 items-center gap-4 pt-6 sm:grid-cols-[1.45fr_.55fr] sm:gap-3">
          <div className="relative mx-auto aspect-[5/4] min-h-[260px] w-full max-w-[780px] min-w-0 sm:aspect-[4/3]">
            <EquipmentViewer model={CAMERA.model} image={CAMERA.image} alt={CAMERA.alt} sizes="(min-width: 768px) 720px, 94vw" />
          </div>
          <div className="relative text-center sm:text-left">
            <p className="font-script text-[clamp(3.5rem,8vw,6.7rem)] leading-[0.9] text-gold-light">Sony M3</p>
            <p className="mt-3 text-sm text-ivory/65">Sony α7 III · Full-frame mirrorless</p>
          </div>
        </div>
      </div>
    </div>
  )
}
