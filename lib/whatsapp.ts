import { SITE } from './site'

export const BOOKING_MESSAGE = "Hello Rathod's Gallery, I'd like to book a shoot."

export type EnquiryDetails = {
  name: string
  phone: string
  service: string
  eventDate: string
  location: string
  message: string
}

export function buildWhatsAppUrl(message?: string): string {
  const base = `https://wa.me/${SITE.whatsappNumber}`
  return message ? `${base}?text=${encodeURIComponent(message)}` : base
}

export function buildEnquiryMessage(details: EnquiryDetails): string {
  return [
    "Hello Rathod's Gallery, I'd like to enquire about a booking.",
    '',
    `Name: ${details.name}`,
    `Phone: ${details.phone}`,
    `Service: ${details.service}`,
    `Event date: ${details.eventDate || 'Not specified'}`,
    `Location: ${details.location || 'Not specified'}`,
    '',
    `Details: ${details.message}`,
  ].join('\n')
}
