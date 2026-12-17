import { contactDetails } from '../data/siteData'

export function FloatingWhatsApp() {
  return (
    <a className="whatsapp-float" href={contactDetails.whatsappUrl} target="_blank" rel="noreferrer" aria-label="Chat with NIVAJRA on WhatsApp">
      <svg aria-hidden="true" viewBox="0 0 24 24" fill="none">
        <path d="M20 11.6a8 8 0 0 1-11.7 7.1L4 20l1.3-4A8 8 0 1 1 20 11.6Z" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
        <path d="M9 8.5c.3 2.8 2.2 4.7 5 5.2l1-1.1 2 .9c-.2 1.3-1.2 2-2.5 2-3.5-.3-6.7-3.3-7-6.8 0-1.2.7-2.2 2-2.4l1 2-1.5 1.2Z" fill="currentColor" />
      </svg>
      <span>WhatsApp</span>
    </a>
  )
}
