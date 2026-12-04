import { useState } from 'react';
import { personalInfo } from '../data/portfolioData';
import {
  CheckCircleIcon,
  MailIcon,
  MapPinIcon,
  PhoneIcon,
  SendIcon,
} from './Icons';

const INITIAL_FORM = {
  name: '',
  email: '',
  subject: '',
  message: '',
};

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validateForm(values) {
  const errors = {};

  if (!values.name.trim()) {
    errors.name = 'Please enter your name.';
  } else if (values.name.trim().length < 2) {
    errors.name = 'Name must be at least 2 characters.';
  }

  if (!values.email.trim()) {
    errors.email = 'Please enter your email address.';
  } else if (!EMAIL_REGEX.test(values.email.trim())) {
    errors.email = 'Please enter a valid email address.';
  }

  if (!values.subject.trim()) {
    errors.subject = 'Please enter a subject.';
  } else if (values.subject.trim().length < 3) {
    errors.subject = 'Subject must be at least 3 characters.';
  }

  if (!values.message.trim()) {
    errors.message = 'Please enter your message.';
  } else if (values.message.trim().length < 10) {
    errors.message = 'Message must be at least 10 characters.';
  }

  return errors;
}

export default function Contact() {
  const [formData, setFormData] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null); // 'success' | 'error' | null
  const [serverMessage, setServerMessage] = useState('');

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));

    // Clear field-level error as soon as the user starts fixing it
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
    if (submitStatus) {
      setSubmitStatus(null);
    }
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (isSubmitting) return;

    const validationErrors = validateForm(formData);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setIsSubmitting(true);
    setSubmitStatus(null);
    setServerMessage('');

    try {
      const response = await fetch(`${API_URL}/api/contact`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      const data = await response.json().catch(() => ({}));

      if (!response.ok) {
        if (data.errors && typeof data.errors === 'object') {
          setErrors(data.errors);
        }
        throw new Error(data.message || 'Failed to send message. Please try again.');
      }

      setSubmitStatus('success');
      setServerMessage(data.message || 'Contact message submitted successfully');
      setFormData(INITIAL_FORM);
      setErrors({});
    } catch (error) {
      setSubmitStatus('error');
      const isNetworkError = error instanceof TypeError;
      setServerMessage(
        isNetworkError
          ? 'Unable to connect to the server. Please check your internet connection or try again later.'
          : error.message || 'Something went wrong. Please try again later.'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="section">
      <div className="container">
        <div className="section__header">
          <span className="section__eyebrow">Get In Touch</span>
          <h2 className="section__title">Contact Me</h2>
          <p className="section__subtitle">
            Have a project in mind or want to discuss an opportunity? Send me a message below.
          </p>
        </div>

        <div className="contact__grid">
          <div className="contact__info card">
            <h3 className="contact__info-title">Let&apos;s Connect</h3>
            <p className="contact__info-text">
              I&apos;m currently open to junior full-stack roles, internships, and freelance web
              development projects. Feel free to reach out!
            </p>

            <div className="contact__info-list">
              <div className="contact__info-item">
                <span className="contact__icon-box">
                  <MailIcon size={18} />
                </span>
                <div>
                  <span className="contact__info-label">Email</span>
                  <a href={`mailto:${personalInfo.email}`} className="contact__info-value">
                    {personalInfo.email}
                  </a>
                </div>
              </div>

              <div className="contact__info-item">
                <span className="contact__icon-box">
                  <PhoneIcon size={18} />
                </span>
                <div>
                  <span className="contact__info-label">Phone</span>
                  <span className="contact__info-value">{personalInfo.phone}</span>
                </div>
              </div>

              <div className="contact__info-item">
                <span className="contact__icon-box">
                  <MapPinIcon size={18} />
                </span>
                <div>
                  <span className="contact__info-label">Location</span>
                  <span className="contact__info-value">{personalInfo.location}</span>
                </div>
              </div>
            </div>
          </div>

          <form className="card contact__form" onSubmit={handleSubmit} noValidate>
            <div className="contact__form-row">
              <div className="form-group">
                <label htmlFor="name" className="form-label">
                  Your Name
                </label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  className={`form-input ${errors.name ? 'form-input--error' : ''}`}
                  placeholder="John Doe"
                  value={formData.name}
                  onChange={handleChange}
                  aria-invalid={Boolean(errors.name)}
                  aria-describedby={errors.name ? 'name-error' : undefined}
                />
                {errors.name && (
                  <span id="name-error" className="form-error" role="alert">
                    {errors.name}
                  </span>
                )}
              </div>

              <div className="form-group">
                <label htmlFor="email" className="form-label">
                  Email Address
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  className={`form-input ${errors.email ? 'form-input--error' : ''}`}
                  placeholder="john@example.com"
                  value={formData.email}
                  onChange={handleChange}
                  aria-invalid={Boolean(errors.email)}
                  aria-describedby={errors.email ? 'email-error' : undefined}
                />
                {errors.email && (
                  <span id="email-error" className="form-error" role="alert">
                    {errors.email}
                  </span>
                )}
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="subject" className="form-label">
                Subject
              </label>
              <input
                id="subject"
                name="subject"
                type="text"
                className={`form-input ${errors.subject ? 'form-input--error' : ''}`}
                placeholder="Project Inquiry or Job Opportunity"
                value={formData.subject}
                onChange={handleChange}
                aria-invalid={Boolean(errors.subject)}
                aria-describedby={errors.subject ? 'subject-error' : undefined}
              />
              {errors.subject && (
                <span id="subject-error" className="form-error" role="alert">
                  {errors.subject}
                </span>
              )}
            </div>

            <div className="form-group">
              <label htmlFor="message" className="form-label">
                Message
              </label>
              <textarea
                id="message"
                name="message"
                rows={5}
                className={`form-input form-textarea ${
                  errors.message ? 'form-input--error' : ''
                }`}
                placeholder="Tell me about your project, timeline, or role..."
                value={formData.message}
                onChange={handleChange}
                aria-invalid={Boolean(errors.message)}
                aria-describedby={errors.message ? 'message-error' : undefined}
              />
              {errors.message && (
                <span id="message-error" className="form-error" role="alert">
                  {errors.message}
                </span>
              )}
            </div>

            {submitStatus === 'success' && (
              <div className="form-alert form-alert--success" role="status">
                <CheckCircleIcon size={18} />
                <span>{serverMessage}</span>
              </div>
            )}

            {submitStatus === 'error' && (
              <div className="form-alert form-alert--error" role="alert">
                <span>{serverMessage}</span>
              </div>
            )}

            <button
              type="submit"
              className="btn btn--primary contact__submit"
              disabled={isSubmitting}
            >
              <SendIcon size={18} />
              <span>{isSubmitting ? 'Sending...' : 'Send Message'}</span>
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
