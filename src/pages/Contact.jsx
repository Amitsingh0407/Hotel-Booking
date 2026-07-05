import { useState } from 'react';
import PageTransition from '../components/PageTransition';
import './StaticPage.css';
import './Contact.css';

const INITIAL_FORM = { name: '', email: '', message: '' };

export default function Contact() {
  const [form, setForm] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  function validate(values) {
    const next = {};
    if (!values.name.trim()) next.name = 'Please enter your name.';
    if (!values.email.trim()) {
      next.email = 'Please enter your email.';
    } else if (!/^\S+@\S+\.\S+$/.test(values.email)) {
      next.email = 'Please enter a valid email address.';
    }
    if (!values.message.trim() || values.message.trim().length < 10) {
      next.message = 'Message should be at least 10 characters.';
    }
    return next;
  }

  function handleChange(e) {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
  }

  function handleSubmit(e) {
    e.preventDefault();
    const validationErrors = validate(form);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length === 0) {
      setSubmitted(true);
      setForm(INITIAL_FORM);
    }
  }

  return (
    <PageTransition>
      <section className="static-hero">
        <div className="container">
          <span className="section-heading__eyebrow">Contact</span>
          <h1>We'd love to hear from you</h1>
          <p>Questions, feedback, or partnership ideas — send us a message and we'll get back to you.</p>
        </div>
      </section>

      <section className="section container contact-layout">
        <div className="contact-info">
          <div className="contact-info__item">
            <span>📍</span>
            <div>
              <h4>Office</h4>
              <p>Noida, Uttar Pradesh, India</p>
            </div>
          </div>
          <div className="contact-info__item">
            <span>✉️</span>
            <div>
              <h4>Email</h4>
              <p>hello@staynest.example</p>
            </div>
          </div>
          <div className="contact-info__item">
            <span>📞</span>
            <div>
              <h4>Phone</h4>
              <p>+91 98765 43210</p>
            </div>
          </div>
        </div>

        <form className="contact-form" onSubmit={handleSubmit} noValidate>
          {submitted && (
            <div className="contact-form__success">
              ✅ Thanks! Your message has been received. We'll be in touch soon.
            </div>
          )}

          <div className="contact-form__field">
            <label htmlFor="name">Full Name</label>
            <input
              id="name"
              name="name"
              type="text"
              value={form.name}
              onChange={handleChange}
              placeholder="Jane Doe"
            />
            {errors.name && <span className="contact-form__error">{errors.name}</span>}
          </div>

          <div className="contact-form__field">
            <label htmlFor="email">Email Address</label>
            <input
              id="email"
              name="email"
              type="email"
              value={form.email}
              onChange={handleChange}
              placeholder="jane@example.com"
            />
            {errors.email && <span className="contact-form__error">{errors.email}</span>}
          </div>

          <div className="contact-form__field">
            <label htmlFor="message">Message</label>
            <textarea
              id="message"
              name="message"
              rows={5}
              value={form.message}
              onChange={handleChange}
              placeholder="Tell us how we can help…"
            />
            {errors.message && <span className="contact-form__error">{errors.message}</span>}
          </div>

          <button type="submit" className="btn btn--primary btn--full">
            Send Message
          </button>
        </form>
      </section>
    </PageTransition>
  );
}
