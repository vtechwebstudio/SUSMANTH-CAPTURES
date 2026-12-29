import { useState, type FormEvent } from 'react'
import { whatsappUrl } from '../data/config'

const services = [
  'Wedding Photography',
  'Pre-Wedding Photography',
  'Birthday Photography',
  'Car & Bike Delivery Photography',
  'House Warming Photography',
  'Festivals & Events Photography',
  'Political Campaign Photography',
  'Custom Shoots',
  'Photo & Video Editing Also Available',
]

export function BookingForm() {
  const [error, setError] = useState('')
  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const form = event.currentTarget
    const data = new FormData(form)
    const required = ['name', 'phone', 'email', 'service', 'date', 'location']
    if (required.some((key) => !String(data.get(key) || '').trim())) {
      setError('Please complete all required fields.')
      return
    }
    const message = `Hello SUSMANTH CAPTURES, I would like to enquire about a photography service.

Full Name: ${data.get('name')}
Phone: ${data.get('phone')}
Email: ${data.get('email')}
Service: ${data.get('service')}
Event Date: ${data.get('date')}
Event Location: ${data.get('location')}
Additional Requirements: ${data.get('requirements') || 'Not provided'}

Please share availability and next steps.`
    setError('')
    window.open(whatsappUrl(message), '_blank', 'noopener,noreferrer')
  }
  return (
    <form className="booking-form" onSubmit={submit} noValidate>
      <div className="form-grid">
        <label>Full Name *<input name="name" autoComplete="name" /></label>
        <label>Phone Number *<input name="phone" type="tel" autoComplete="tel" /></label>
        <label>Email Address *<input name="email" type="email" autoComplete="email" /></label>
        <label>Photography Service *<select name="service" defaultValue=""><option value="" disabled>Select a service</option>{services.map((s) => <option key={s}>{s}</option>)}</select></label>
        <label>Event Date *<input name="date" type="date" /></label>
        <label>Event Location *<input name="location" /></label>
      </div>
      <label>Additional Requirements<textarea name="requirements" rows={5} /></label>
      {error && <p className="form-error" role="alert">{error}</p>}
      <button className="gold-button form-submit" type="submit">SEND ENQUIRY VIA WHATSAPP</button>
      <p className="form-note">Opening WhatsApp does not confirm a booking. Availability and final details must be discussed directly.</p>
    </form>
  )
}
