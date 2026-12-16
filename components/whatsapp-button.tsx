import { MessageCircle } from 'lucide-react'
import { BOOKING_MESSAGE, buildWhatsAppUrl } from '@/lib/whatsapp'

export function WhatsAppButton() {
  return (
    <a
      href={buildWhatsAppUrl(BOOKING_MESSAGE)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      className="fixed right-4 bottom-4 z-40 inline-flex size-12 rounded-full shadow-xl items-center justify-center bg-gold text-black transition-colors hover:bg-gold-light md:right-6 md:bottom-6"
    >
      <MessageCircle aria-hidden="true" className="size-6" />
    </a>
  )
}

