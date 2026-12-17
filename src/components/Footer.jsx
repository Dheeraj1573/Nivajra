import { contactDetails } from '../data/siteData'
import { ArrowIcon } from './ArrowIcon'
import { Brand } from './Brand'

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-main">
          <div className="footer-brand">
            <Brand footer />
            <p className="footer-registered-name">{contactDetails.company}</p>
            <p>Practical learning for a world shaped by technology.</p>
            <span className="footer-tagline">LEARN <i>•</i> INNOVATE <i>•</i> GROW</span>
          </div>
          <div className="footer-column"><span>EXPLORE</span><a href="#about">About us</a><a href="#programmes">Programmes</a><a href="#domains">Technology domains</a><a href="#internships">Internships</a></div>
          <div className="footer-column"><span>LEARN WITH US</span><a href="#student-journey">For students</a><a href="#faculty">For faculty</a><a href="#workshops">Workshops</a><a href="#collaboration">For colleges</a></div>
          <div className="footer-column footer-contact">
            <span>GET IN TOUCH</span>
            <p className="footer-location">
              <svg aria-hidden="true" viewBox="0 0 24 24" fill="none"><path d="M19 10c0 5-7 11-7 11S5 15 5 10a7 7 0 1 1 14 0Z" stroke="currentColor" strokeWidth="1.7" /><circle cx="12" cy="10" r="2.2" stroke="currentColor" strokeWidth="1.7" /></svg>
              <span>Tirupati, Andhra Pradesh</span>
            </p>
            <a href={contactDetails.phoneHref}>
              <svg aria-hidden="true" viewBox="0 0 24 24" fill="none"><path d="M7.2 3.5h2.5l1.2 4-1.7 1.7a15 15 0 0 0 5.6 5.6l1.7-1.7 4 1.2v2.5a2 2 0 0 1-2.2 2A16.5 16.5 0 0 1 5.2 5.7a2 2 0 0 1 2-2.2Z" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" /></svg>
              <span>{contactDetails.phone}</span>
            </a>
            <a href={contactDetails.emailHref}>
              <svg aria-hidden="true" viewBox="0 0 24 24" fill="none"><rect x="3.5" y="5.5" width="17" height="13" rx="1.5" stroke="currentColor" strokeWidth="1.7" /><path d="m4.5 7 7.5 6 7.5-6" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" /></svg>
              <span>{contactDetails.email}</span>
            </a>
            <a href={contactDetails.whatsappUrl} target="_blank" rel="noreferrer">
              <svg aria-hidden="true" viewBox="0 0 24 24" fill="none"><path d="M20 11.6a8 8 0 0 1-11.7 7.1L4 20l1.3-4A8 8 0 1 1 20 11.6Z" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" /><path d="M9 8.5c.3 2.8 2.2 4.7 5 5.2l1-1.1 2 .9c-.2 1.3-1.2 2-2.5 2-3.5-.3-6.7-3.3-7-6.8 0-1.2.7-2.2 2-2.4l1 2-1.5 1.2Z" fill="currentColor" /></svg>
              <span>WhatsApp Enquiry</span>
            </a>
            <a href="#contact-form">Send an enquiry <ArrowIcon diagonal /></a>
          </div>
        </div>
        <div className="footer-bottom"><span>© {new Date().getFullYear()} {contactDetails.company}</span><span>Made for learners and the people who teach them.</span><div><a href="#contact">Privacy policy</a><a href="#contact">Terms & conditions</a></div></div>
      </div>
    </footer>
  )
}
