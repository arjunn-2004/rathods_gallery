'use client'

import Image from 'next/image'
import { CAMERA } from '@/lib/equipment'
import { EquipmentViewer } from './equipment-viewer'
import { WORK_ITEMS } from '@/lib/portfolio'
import { SectionBackdrop } from './section-backdrop'

const frames = WORK_ITEMS.filter(item => ['golden-vows', 'stage-light', 'dusk-shoreline', 'profile-in-gold', 'under-the-archway'].includes(item.id))

export function CameraShowcase() {
  return (
    <div className="section-pad">
      <div className="section-inner">
        <header className="section-title-wrap flex flex-col justify-center border-b border-ivory/15 pb-6">
          <SectionBackdrop label="EQUIPMENT" />
          <p className="eyebrow mb-4">Behind the frame</p>
          <h3 className="section-heading">The <span className="text-gold-metal">gear.</span></h3>
        </header>
        <div className="relative mx-auto mt-10 max-w-5xl overflow-hidden border border-ivory/10 bg-black">
          <div className="mx-auto flex max-w-[720px] items-center justify-center gap-2 px-4 pt-7 sm:gap-4 sm:px-8 sm:pt-10" aria-label="Sample visual styles">
            {frames.map((item, i) => (
              <div key={item.id} className="relative aspect-[3/4] w-[19%] overflow-hidden border border-ivory/20 shadow-xl" style={{transform: `translateY(${Math.abs(i - 2) * 7}px) rotate(${(i - 2) * 3}deg)`}}>
                <Image src={item.image} alt={item.alt} fill sizes="(min-width: 768px) 150px, 17vw" className="object-cover" />
              </div>
            ))}
          </div>
          <div className="relative mx-auto grid min-w-0 items-center gap-2 px-5 pb-7 sm:grid-cols-[1.25fr_.75fr] sm:gap-4 sm:px-12">
            <div className="relative aspect-[4/3] min-h-[275px] min-w-0">
              <EquipmentViewer model={CAMERA.model} image={CAMERA.image} alt={CAMERA.alt} sizes="(min-width: 768px) 560px, 90vw" />
            </div>
            <div className="relative text-center sm:text-left">
              <p className="font-script text-[clamp(3.5rem,8vw,6.7rem)] leading-[0.9] text-gold-light">Sony M3</p>
              <p className="mt-4 text-sm text-ivory/60">Full-frame mirrorless camera</p>
            </div>
          </div>
        </div>
        <p className="mt-3 text-center text-xs text-ivory/50">Interactive equipment models are illustrative approximations. Photography shown is sample imagery.</p>
      </div>
    </div>
  )
}
