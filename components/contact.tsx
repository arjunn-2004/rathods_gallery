'use client'

import { type ChangeEvent, type FormEvent, useState } from 'react'
import { SERVICES } from '@/lib/services'
import { SITE } from '@/lib/site'
import { BOOKING_MESSAGE, buildEnquiryMessage, buildWhatsAppUrl, type EnquiryDetails } from '@/lib/whatsapp'
import { MagneticLink } from './magnetic-link'
import { SectionBackdrop } from './section-backdrop'

const EMPTY_ENQUIRY: EnquiryDetails = {
  name: '',
  phone: '',
  service: '',
  eventDate: '',
  location: '',
  message: '',
}

const FIELD_CLASS =
  'w-full min-w-0 border border-ivory/20 bg-ink px-3 py-3 text-base text-ivory placeholder:text-ivory/35 focus:border-gold-light'
const LABEL_CLASS = 'text-xs font-semibold tracking-[0.1em] text-ivory/75 uppercase'

export function Contact() {
  const [details, setDetails] = useState<EnquiryDetails>(EMPTY_ENQUIRY)
  const [draft, setDraft] = useState<string | null>(null)

  const updateField =
    (field: keyof EnquiryDetails) =>
    (event: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
      const { value } = event.target
      setDetails((current) => ({ ...current, [field]: value }))
      setDraft(null)
    }

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setDraft(buildEnquiryMessage(details))
  }

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="section-pad bg-black"
    >
      <div className="section-inner">
        <header className="section-title-wrap">
        <SectionBackdrop label="CONTACT" />
        <p className="eyebrow mb-4">Contact</p>
        <h2
          id="contact-heading"
          className="section-heading max-w-4xl"
        >
          <span className="block text-ivory">Let&apos;s create</span>
          <span className="text-gold-metal block">something timeless.</span>
        </h2>
        </header>

        <div className="mt-10 grid gap-12 lg:grid-cols-12 lg:gap-x-10">
          <div className="flex flex-col gap-10 lg:col-span-4">
            <div>
              <p className="eyebrow">Direct</p>
              <a
                href={`tel:${SITE.phoneTel}`}
                className="mt-4 block text-[clamp(1.5rem,3vw,2.25rem)] font-semibold text-ivory hover:text-gold-light"
              >
                {SITE.phoneDisplay}
              </a>
            </div>

            <MagneticLink href={buildWhatsAppUrl(BOOKING_MESSAGE)} external variant="primary">
              WhatsApp booking
            </MagneticLink>

            <ul className="flex flex-col gap-5 text-sm">
              <li>
                <span className="block text-xs tracking-[0.2em] text-ivory/50 uppercase">Studio</span>
                <a
                  href={SITE.brandInstagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-ivory hover:text-gold-light"
                >
                  {SITE.brandHandle}
                </a>
              </li>
              <li>
                <span className="block text-xs tracking-[0.2em] text-ivory/50 uppercase">Photographer</span>
                <a
                  href={SITE.ownerInstagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-ivory hover:text-gold-light"
                >
                  {SITE.ownerHandle}
                </a>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-7 lg:col-start-6">
            <form onSubmit={handleSubmit} className="grid gap-x-5 gap-y-5 md:grid-cols-2">
              <div className="flex flex-col gap-2">
                <label htmlFor="enquiry-name" className={LABEL_CLASS}>
                  Name
                </label>
                <input
                  id="enquiry-name"
                  name="name"
                  placeholder="Your name"
                  required
                  autoComplete="name"
                  value={details.name}
                  onChange={updateField('name')}
                  className={FIELD_CLASS}
                />
              </div>

              <div className="flex flex-col gap-2">
                <label htmlFor="enquiry-phone" className={LABEL_CLASS}>
                  Phone number
                </label>
                <input
                  id="enquiry-phone"
                  name="phone"
                  placeholder="+91"
                  type="tel"
                  required
                  autoComplete="tel"
                  inputMode="tel"
                  value={details.phone}
                  onChange={updateField('phone')}
                  className={FIELD_CLASS}
                />
              </div>

              <div className="flex flex-col gap-2">
                <label htmlFor="enquiry-service" className={LABEL_CLASS}>
                  Service required
                </label>
                <select
                  id="enquiry-service"
                  name="service"
                  required
                  value={details.service}
                  onChange={updateField('service')}
                  className={`${FIELD_CLASS} rounded-none`}
                >
                  <option value="" disabled>
                    Select a service
                  </option>
                  {SERVICES.map((service) => (
                    <option key={service.id} value={service.title} className="bg-ink">
                      {service.title}
                    </option>
                  ))}
                  <option value="Not sure yet" className="bg-ink">
                    Not sure yet
                  </option>
                </select>
              </div>

              <div className="flex flex-col gap-2">
                <label htmlFor="enquiry-date" className={LABEL_CLASS}>
                  Event date
                </label>
                <input
                  id="enquiry-date"
                  name="eventDate"
                  type="date"
                  value={details.eventDate}
                  onChange={updateField('eventDate')}
                  className={`${FIELD_CLASS} scheme-dark`}
                />
              </div>

              <div className="flex flex-col gap-2 md:col-span-2">
                <label htmlFor="enquiry-location" className={LABEL_CLASS}>
                  Location
                </label>
                <input
                  id="enquiry-location"
                  name="location"
                  placeholder="City or venue"
                  autoComplete="off"
                  value={details.location}
                  onChange={updateField('location')}
                  className={FIELD_CLASS}
                />
              </div>

              <div className="flex flex-col gap-2 md:col-span-2">
                <label htmlFor="enquiry-message" className={LABEL_CLASS}>
                  Message
                </label>
                <textarea
                  id="enquiry-message"
                  name="message"
                  placeholder="What would you like us to capture?"
                  required
                  rows={4}
                  value={details.message}
                  onChange={updateField('message')}
                  className={`${FIELD_CLASS} resize-y`}
                />
              </div>

              <div className="flex flex-wrap items-center gap-x-6 gap-y-4 md:col-span-2">
                <button
                  type="submit"
                  className="inline-flex min-h-12 items-center justify-center border border-gold bg-gold px-6 text-xs font-semibold tracking-[0.18em] text-black uppercase transition-colors hover:bg-gold-light"
                >
                  Prepare WhatsApp message
                </button>
                <p className="text-xs leading-relaxed text-ivory/55">
                  Nothing is sent until you press send inside WhatsApp.
                </p>
              </div>
            </form>

            {draft && (
              <div className="mt-14 border-t border-ivory/10 pt-10">
                <h3 className="font-display text-3xl text-ivory uppercase">Review your message</h3>
                <p className="mt-3 text-sm text-ivory/60">
                  This is a draft. Edit the form above to change it.
                </p>
                <p className="mt-6 border border-ivory/15 p-5 text-sm leading-relaxed whitespace-pre-line text-ivory/80">
                  {draft}
                </p>
                <div className="mt-8">
                  <MagneticLink href={buildWhatsAppUrl(draft)} external variant="primary">
                    Open WhatsApp to send
                  </MagneticLink>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}

