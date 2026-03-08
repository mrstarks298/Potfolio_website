import React, { useEffect, useRef, useState } from 'react';
import { useForm, ValidationError } from '@formspree/react';
import './Contact.css';

const Contact: React.FC = () => {
  const [state, handleSubmit] = useForm('xreygpde');
  const [showSuccess, setShowSuccess] = useState(false);
  const formRef = useRef<HTMLFormElement | null>(null);

  useEffect(() => {
    if (!state.succeeded) return;

    formRef.current?.reset();
    setShowSuccess(true);
    const timer = window.setTimeout(() => {
      setShowSuccess(false);
    }, 3500);

    return () => window.clearTimeout(timer);
  }, [state.succeeded]);

  return (
    <section id="contact" className="contact">
      <div className="contact-container">
        <div className="contact-left">
          <h2>Let's Connect</h2>
          <p className="contact-intro">
            I'm always open to discussing AI innovations, project collaborations, or potential internship opportunities. Feel free to reach out!
          </p>
          <div className="contact-links">
            <a href="mailto:saurabhagrahariiitjee2022@gmail.com" className="contact-link">
              <span className="link-icon">📧</span>
              saurabhagrahariiitjee2022@gmail.com
            </a>
            <div className="social-links">
              <a
                href="https://linkedin.com/in/saurabh-agrahari1234"
                className="social-icon"
                title="LinkedIn"
                target="_blank"
                rel="noreferrer"
              >
                in
              </a>
              <a
                href="https://wa.me/919125985931"
                className="social-icon"
                title="WhatsApp"
                target="_blank"
                rel="noreferrer"
              >
                <img src="/wp.png" alt="WhatsApp" className="social-icon-image" />
              </a>
              <a
                href="https://codolio.com/profile/maxcoder143"
                className="social-icon"
                title="Codolio"
                target="_blank"
                rel="noreferrer"
              >
                <img src="/cololio.png" alt="Codolio" className="social-icon-image" />
              </a>
            </div>
          </div>
        </div>

        <form ref={formRef} className="contact-form" onSubmit={handleSubmit}>
          {showSuccess && (
            <p className="form-success">✓ Thanks for reaching out! 💜</p>
          )}
          <div className="form-group">
            <label>Name</label>
            <input
              type="text"
              name="name"
              placeholder="Your Name"
              required
            />
            <ValidationError
              prefix="Name"
              field="name"
              errors={state.errors}
            />
          </div>
          <div className="form-group">
            <label>Email</label>
            <input
              id="email"
              type="email"
              name="email"
              placeholder="Your Email"
              required
            />
            <ValidationError
              prefix="Email"
              field="email"
              errors={state.errors}
            />
          </div>
          <div className="form-group">
            <label>Message</label>
            <textarea
              id="message"
              rows={4}
              name="message"
              placeholder="Your Message"
              required
            ></textarea>
            <ValidationError
              prefix="Message"
              field="message"
              errors={state.errors}
            />
          </div>
          <button type="submit" className="send-btn" disabled={state.submitting}>
            {state.submitting ? 'Sending...' : 'Send Message'}
          </button>
        </form>
      </div>
    </section>
  );
};

export default Contact;
