import { useEffect } from 'react'
import { EnquiryForm } from './EnquiryForm'

export function EnquiryModal({ open, onClose }) {
  useEffect(() => {
    if (!open) return undefined

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') onClose()
    }

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', handleKeyDown)

    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [open, onClose])

  if (!open) return null

  return (
    <div
      className="enquiry-modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="enquiry-modal-title"
      data-lenis-prevent
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose()
      }}
    >
      <div className="enquiry-modal">
        <button
          type="button"
          className="enquiry-modal-close"
          aria-label="Close enquiry form"
          onClick={onClose}
        >
          <svg aria-hidden="true" viewBox="0 0 24 24" fill="none">
            <path d="M6 6l12 12M18 6 6 18" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          </svg>
        </button>
        <EnquiryForm className="contact-form contact-form--modal" titleId="enquiry-modal-title" />
      </div>
    </div>
  )
}
