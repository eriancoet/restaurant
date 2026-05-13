import { useState, type FormEvent } from 'react'

export function BookingForm() {
  const [submitted, setSubmitted] = useState(false)

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setSubmitted(true)
    window.setTimeout(() => setSubmitted(false), 4200)
  }

  return (
    <form className="booking-card reveal" aria-label="Reservation booking form" onSubmit={handleSubmit}>
      <div className="booking-card-header">
        <p className="eyebrow">Book a Table</p>
        <h3>Reserve Your Table</h3>
      </div>

      <div className="booking-grid">
        <label>
          <span>Full Name</span>
          <input name="fullName" type="text" autoComplete="name" required />
        </label>
        <label>
          <span>Email Address</span>
          <input name="email" type="email" autoComplete="email" required />
        </label>
        <label>
          <span>Phone Number</span>
          <input name="phone" type="tel" autoComplete="tel" required />
        </label>
        <label>
          <span>Preferred Date</span>
          <input name="date" type="date" required />
        </label>
        <label>
          <span>Preferred Time</span>
          <input name="time" type="time" required />
        </label>
        <label>
          <span>Number of Guests</span>
          <input name="guests" type="number" min="1" max="20" defaultValue="2" required />
        </label>
        <label className="booking-wide">
          <span>Special Requests</span>
          <textarea name="requests" rows={4} placeholder="Dietary notes, preferred seating, celebration details..." />
        </label>
      </div>

      <button type="submit" className="button booking-submit">
        Reserve Your Table
      </button>

      <div className={`booking-success ${submitted ? 'is-visible' : ''}`} role="status" aria-live="polite">
        <span aria-hidden="true" />
        <p>Your request has been received. We will be in touch shortly.</p>
      </div>
    </form>
  )
}
