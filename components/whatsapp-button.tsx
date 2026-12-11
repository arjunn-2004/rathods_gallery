import { MessageCircle } from 'lucide-react'
import { BOOKING_MESSAGE, buildWhatsAppUrl } from '@/lib/whatsapp'

export function WhatsAppButton() {
  return (
    <a
      href={buildWhatsAppUrl(BOOKING_MESSAGE)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      className="fixed right-4 bottom-4 z-40 inline-flex size-14 items-center justify-center bg-gold text-black transition-colors hover:bg-gold-light md:right-8 md:bottom-8"
    >
      <MessageCircle aria-hidden="true" className="size-6" />
    </a>
  )
}
