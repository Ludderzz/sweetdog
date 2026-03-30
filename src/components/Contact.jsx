import { useState } from 'react'
import './Contact.css'

const quickMessages = [
  { label: 'Book an Appointment', msg: "Hi Sweets Dog Grooming! I'd like to book an appointment for my dog. Could you let me know your availability?" },
  { label: 'Get a Price Quote', msg: "Hi! I'd love to get a price quote for grooming my dog. Could you help?" },
  { label: 'Teeth Cleaning Enquiry', msg: "Hi! I'm interested in the ultrasonic teeth cleaning service. Can you tell me more?" },
  { label: 'Puppy First Groom', msg: "Hi! I have a puppy who needs their first groom. Do you offer puppy introduction appointments?" },
]

const Contact = () => {
  const [name, setName] = useState('')
  const [dogName, setDogName] = useState('')
  const [breed, setBreed] = useState('')
  const [message, setMessage] = useState(quickMessages[0].msg)
  const [selectedQuick, setSelectedQuick] = useState(0)

  const handleQuickSelect = (i) => {
    setSelectedQuick(i)
    setMessage(quickMessages[i].msg)
  }

  const buildWhatsAppUrl = () => {
    let text = message
    if (name) text = `Hi, my name is ${name}. ` + text
    if (dogName) text += ` My dog's name is ${dogName}`
    if (breed) text += ` (${breed})`
    if (dogName || breed) text += '.'
    return `https://wa.me/447957213049?text=${encodeURIComponent(text)}`
  }

  const openWhatsApp = () => {
    window.open(buildWhatsAppUrl(), '_blank')
  }

  return (
    <section id="contact" className="contact">
      <div className="contact__ambient"></div>

      <div className="container">
        <div className="contact__inner">

          <div className="contact__info">
            <div className="section-label">Get In Touch</div>
            <h2 className="contact__title">
              Ready to Book?<br />
              <em>Let's Chat</em>
            </h2>
            <p className="contact__body">
              The quickest way to book is via WhatsApp. Send us a message and we'll
              get back to you to arrange the perfect time for your dog's visit.
            </p>

            <div className="contact__details">
              <a href="tel:07957213049" className="contact__detail-item">
                <div className="contact__detail-icon">📞</div>
                <div>
                  <div className="contact__detail-label">Phone</div>
                  <div className="contact__detail-value">07957 213049</div>
                </div>
              </a>

              <div className="contact__detail-item">
                <div className="contact__detail-icon">📍</div>
                <div>
                  <div className="contact__detail-label">Location</div>
                  <div className="contact__detail-value">124 Ashton Drive, Bristol BS3 2PT</div>
                </div>
              </div>

              <a href="mailto:sweetsdoggrooming@mail.com" className="contact__detail-item">
                <div className="contact__detail-icon">✉️</div>
                <div>
                  <div className="contact__detail-label">Email</div>
                  <div className="contact__detail-value">sweetsdoggrooming@mail.com</div>
                </div>
              </a>
            </div>

            <div className="contact__process">
              <div className="contact__process-title">How It Works</div>
              {[
                { num: '01', title: 'Message Us', desc: 'Tell us about your dog via WhatsApp' },
                { num: '02', title: 'Book a Time', desc: 'We\'ll find the perfect slot together' },
                { num: '03', title: 'Drop Off & Relax', desc: 'We handle everything from there' },
              ].map((step) => (
                <div key={step.num} className="contact__step">
                  <span className="contact__step-num">{step.num}</span>
                  <div>
                    <div className="contact__step-title">{step.title}</div>
                    <div className="contact__step-desc">{step.desc}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="contact__form-card">
            <div className="contact__form-header">
              <div className="contact__wa-badge">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                </svg>
                <span>WhatsApp Booking</span>
              </div>
              <p className="contact__form-subtitle">Fill in your details and we'll open WhatsApp with a pre-written message ready to send.</p>
            </div>

            <div className="contact__form">
              <div className="contact__quick-btns">
                {quickMessages.map((q, i) => (
                  <button
                    key={q.label}
                    className={`contact__quick-btn ${i === selectedQuick ? 'contact__quick-btn--active' : ''}`}
                    onClick={() => handleQuickSelect(i)}
                  >
                    {q.label}
                  </button>
                ))}
              </div>

              <div className="contact__field-row">
                <div className="contact__field">
                  <label>Your Name (optional)</label>
                  <input
                    type="text"
                    placeholder="e.g. Sarah"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                  />
                </div>
                <div className="contact__field">
                  <label>Dog's Name (optional)</label>
                  <input
                    type="text"
                    placeholder="e.g. Buddy"
                    value={dogName}
                    onChange={(e) => setDogName(e.target.value)}
                  />
                </div>
              </div>

              <div className="contact__field">
                <label>Breed (optional)</label>
                <input
                  type="text"
                  placeholder="e.g. Cockapoo, Labrador, French Bulldog..."
                  value={breed}
                  onChange={(e) => setBreed(e.target.value)}
                />
              </div>

              <div className="contact__field">
                <label>Your Message</label>
                <textarea
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                />
              </div>

              <button className="contact__send-btn btn-whatsapp" onClick={openWhatsApp}>
                <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                </svg>
                <span>Open in WhatsApp & Send</span>
              </button>

              <p className="contact__form-note">
                This will open WhatsApp with your message ready to send to 07957 213049
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Contact
