import { useState } from 'react'
import { contactDetails, departments, programmes } from '../data/siteData'
import { ArrowIcon } from './ArrowIcon'

export function EnquiryForm({ id, className = 'contact-form', titleId }) {
  const [formMessage, setFormMessage] = useState('')

  const handleSubmit = (event) => {
    event.preventDefault()
    setFormMessage('')
    const form = event.currentTarget

    if (!form.reportValidity()) {
      setFormMessage('Please check the required fields and enter a valid email address.')
      return
    }

    const formData = new FormData(form)
    const values = {
      name: String(formData.get('name') ?? '').trim(),
      email: String(formData.get('email') ?? '').trim(),
      phone: String(formData.get('phone') ?? '').trim(),
      institution: String(formData.get('institution') ?? '').trim(),
      department: String(formData.get('department') ?? '').trim(),
      programme: String(formData.get('programme') ?? '').trim(),
      message: String(formData.get('message') ?? '').trim(),
    }

    if (Object.values(values).some((value) => !value)) {
      setFormMessage('Please complete all required fields before continuing.')
      return
    }

    const whatsappMessage = [
      'Hello NIVAJRA Technologies Pvt. Ltd.,',
      '',
      'I would like to enquire about your programmes.',
      '',
      `Name: ${values.name}`,
      `Email: ${values.email}`,
      `Mobile: ${values.phone}`,
      `College / Institution: ${values.institution}`,
      `Department: ${values.department}`,
      `Interested Programme: ${values.programme}`,
      'Message:',
      values.message,
      '',
      'Thank you.',
    ].join('\n')

    try {
      window.location.assign(`${contactDetails.whatsappUrl}?text=${encodeURIComponent(whatsappMessage)}`)
    } catch (error) {
      console.error('Unable to initiate the WhatsApp enquiry redirect.', error)
      setFormMessage(`WhatsApp could not be opened. Please call ${contactDetails.phone} or email ${contactDetails.email}.`)
    }
  }

  return (
    <form className={className} id={id} onSubmit={handleSubmit}>
      <div className="form-heading">
        <span id={titleId}>ENQUIRY FORM</span>
        <p>All fields are required. Your enquiry opens in WhatsApp for you to review and send.</p>
      </div>
      <div className="form-row">
        <label>Full name<input name="name" type="text" autoComplete="name" placeholder="Your name" required /></label>
        <label>Email address<input name="email" type="email" autoComplete="email" placeholder="you@example.com" required /></label>
      </div>
      <div className="form-row">
        <label>Mobile number<input name="phone" type="tel" autoComplete="tel" inputMode="tel" placeholder="+91" required /></label>
        <label>College / institution<input name="institution" type="text" autoComplete="organization" placeholder="Institution name" required /></label>
      </div>
      <div className="form-row">
        <label>Department
          <select name="department" defaultValue="" required>
            <option value="" disabled>Select department</option>
            {departments.map(({ name }) => <option key={name}>{name}</option>)}
            <option>Other</option>
          </select>
        </label>
        <label>Interested programme
          <select name="programme" defaultValue="" required>
            <option value="" disabled>Select a programme</option>
            {programmes.map(({ title }) => <option key={title}>{title}</option>)}
            <option>Technology domain training</option>
            <option>Institutional collaboration</option>
          </select>
        </label>
      </div>
      <label>Message<textarea name="message" rows="3" placeholder="What would you like to explore?" required /></label>
      <div className="form-submit-row">
        <button className="button button--lime" type="submit">Submit enquiry <ArrowIcon /></button>
        <span>WhatsApp will open with your message. You’ll press Send there.</span>
      </div>
      <p className="form-message" role="status" aria-live="polite">{formMessage}</p>
    </form>
  )
}
