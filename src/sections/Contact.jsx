import { ArrowIcon } from '../components/ArrowIcon'
import { EnquiryForm } from '../components/EnquiryForm'
import { Eyebrow } from '../components/Eyebrow'
import { contactDetails } from '../data/siteData'

export function Contact() {
  return (
    <section className="contact-section section" id="contact">
      <div className="container contact-grid">
        <div className="contact-copy reveal">
          <Eyebrow dark>Start a conversation</Eyebrow>
          <h2>Let’s build your<br /><em>future together.</em></h2>
          <p>Tell us what you’re looking to learn or how your institution would like to collaborate. We’ll shape the next step around you.</p>
          <div className="contact-pathways">
            <a href="#contact-form"><span>01</span>I'm a student <ArrowIcon /></a>
            <a href="#contact-form"><span>02</span>I'm from a college <ArrowIcon /></a>
            <a href="#contact-form"><span>03</span>I'm a faculty member <ArrowIcon /></a>
          </div>
          <div className="contact-location">
            <span>COMPANY</span>
            <p className="contact-company-name">{contactDetails.company}</p>
            <div className="contact-details">
              <a className="contact-detail" href={contactDetails.phoneHref}>
                <span>PHONE</span>
                <strong>{contactDetails.phone}</strong>
              </a>
              <a className="contact-detail" href={contactDetails.emailHref}>
                <span>EMAIL</span>
                <strong>{contactDetails.email}</strong>
              </a>
            </div>
          </div>
        </div>
        <EnquiryForm id="contact-form" className="contact-form reveal" />
      </div>
    </section>
  )
}
