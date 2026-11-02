
import React, { useState } from "react";

const styles = `
.contact-page {
  --brown: #713b20;
  --dark: #321b12;
  --orange: #d98b42;
  --cream: #fff8ef;
  --muted: #76685f;
  background: #fff;
  color: var(--dark);
  font-family: inherit;
}

.contact-page * {
  box-sizing: border-box;
}

.contact-page a {
  text-decoration: none;
}

.contact-hero {
  min-height: 470px;
  padding: 70px 8%;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 45px;
  overflow: hidden;
  background: var(--cream);
}

.contact-hero-content {
  flex: 1;
  max-width: 650px;
}

.contact-tag {
  display: inline-block;
  margin-bottom: 20px;
  color: var(--brown);
  font-size: 11px;
  font-weight: 800;
  letter-spacing: 3px;
}

.contact-hero h1 {
  margin: 0 0 22px;
  color: var(--dark);
  font-size: clamp(40px, 5.5vw, 72px);
  font-weight: 800;
  line-height: 1.08;
  letter-spacing: -2px;
}

.contact-hero h1 span,
.contact-info h2 span {
  color: var(--orange);
}

.contact-hero-content > p {
  max-width: 520px;
  margin: 0 0 30px;
  color: var(--muted);
  font-size: 15px;
  line-height: 1.9;
}

.contact-hero-btn,
.contact-bottom > a {
  display: inline-flex;
  align-items: center;
  gap: 20px;
  padding: 15px 23px;
  background: var(--brown);
  color: #fff;
  font-size: 11px;
  font-weight: 800;
  letter-spacing: 1px;
  transition: background .25s ease;
}

.contact-hero-btn:hover,
.contact-bottom > a:hover {
  background: var(--orange);
}

.contact-hero-art {
  flex: 0 0 300px;
  display: grid;
  place-items: center;
}

.contact-art-circle {
  width: 280px;
  height: 280px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  border: 1px solid #e8c8a5;
  border-radius: 50%;
  background: #f7ead9;
  transform: rotate(3deg);
}

.contact-cup {
  font-size: 110px;
  line-height: 1.25;
}

.contact-steam {
  color: var(--orange);
  font-size: 34px;
  transform: rotate(90deg);
}

.contact-art-text {
  margin-top: 10px;
  color: var(--brown);
  font-size: 9px;
  font-weight: 800;
  letter-spacing: 2px;
}

.contact-details {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 20px;
  padding: 55px 8%;
}

.contact-detail-card {
  padding: 28px 18px;
  text-align: center;
  border: 1px solid #eee6de;
  border-radius: 12px;
  background: #fff;
  transition: transform .25s ease, box-shadow .25s ease;
}

.contact-detail-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 10px 28px rgba(50, 27, 18, .07);
}

.contact-detail-icon {
  width: 48px;
  height: 48px;
  margin: 0 auto 16px;
  display: grid;
  place-items: center;
  border-radius: 50%;
  background: var(--cream);
  color: var(--brown);
  font-size: 23px;
}

.contact-detail-card h3 {
  margin: 0 0 8px;
  font-size: 17px;
}

.contact-detail-card p {
  margin: 0 0 12px;
  color: var(--muted);
  font-size: 13px;
}

.contact-detail-card > a {
  color: var(--brown);
  font-size: 13px;
  font-weight: 700;
  overflow-wrap: anywhere;
}

.contact-main {
  display: grid;
  grid-template-columns: .9fr 1.1fr;
  gap: 65px;
  padding: 75px 8%;
  background: #fcfaf7;
  scroll-margin-top: 30px;
}

.contact-info {
  padding-top: 18px;
}

.contact-info h2 {
  margin: 0 0 22px;
  font-size: clamp(38px, 4.5vw, 57px);
  line-height: 1.12;
  letter-spacing: -1.5px;
}

.contact-info-description {
  max-width: 430px;
  color: var(--muted);
  font-size: 14px;
  line-height: 1.9;
}

.contact-info-note {
  display: flex;
  align-items: flex-start;
  gap: 14px;
  margin: 30px 0;
}

.contact-note-icon {
  color: var(--orange);
  font-size: 25px;
}

.contact-info-note strong {
  font-size: 13px;
}

.contact-info-note p {
  margin: 7px 0 0;
  color: var(--muted);
  font-size: 12px;
  line-height: 1.7;
}

.contact-whatsapp {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  padding: 15px 20px;
  border: 1px solid #c8d9c8;
  color: #27673c;
  font-size: 11px;
  font-weight: 800;
  letter-spacing: 1px;
}

.contact-whatsapp:hover {
  background: #edf7ee;
}

.contact-form-wrapper {
  min-width: 0;
  padding: 35px;
  border: 1px solid #eee7df;
  border-radius: 15px;
  background: #fff;
  box-shadow: 0 12px 40px rgba(50, 27, 18, .04);
}

.contact-form-heading h2 {
  margin: 0 0 8px;
  font-size: 25px;
  letter-spacing: -.5px;
}

.contact-form-heading p {
  margin: 0 0 28px;
  color: var(--muted);
  font-size: 13px;
}

.contact-form {
  display: flex;
  flex-direction: column;
  gap: 19px;
}

.contact-input-row {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 15px;
}

.contact-field {
  display: flex;
  flex-direction: column;
  gap: 9px;
  min-width: 0;
}

.contact-field label {
  color: #45362d;
  font-size: 12px;
  font-weight: 700;
}

.contact-field input,
.contact-field select,
.contact-field textarea {
  display: block;
  width: 100%;
  min-width: 0;
  padding: 14px;
  border: 1px solid #e8e2dc;
  border-radius: 6px;
  outline: none;
  background: #fff;
  color: var(--dark);
  font-family: inherit;
  font-size: 13px;
  transition: border-color .2s ease;
}

.contact-field input:focus,
.contact-field select:focus,
.contact-field textarea:focus {
  border-color: var(--orange);
}

.contact-field textarea {
  min-height: 120px;
  resize: vertical;
}

.contact-submit {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 15px;
  width: 100%;
  padding: 17px 20px;
  border: none;
  background: var(--brown);
  color: #fff;
  font-size: 12px;
  font-weight: 800;
  letter-spacing: 1px;
  cursor: pointer;
  transition: background .25s ease;
}

.contact-submit:hover {
  background: var(--orange);
}

.contact-form-footnote {
  margin: -8px 0 0;
  color: #82766d;
  font-size: 11px;
  line-height: 1.6;
}

.contact-bottom {
  padding: 65px 20px;
  text-align: center;
  background: var(--dark);
  color: #fff;
}

.contact-bottom > span {
  color: #e8b47f;
  font-size: 10px;
  font-weight: 800;
  letter-spacing: 3px;
}

.contact-bottom h2 {
  max-width: 650px;
  margin: 17px auto 25px;
  font-size: clamp(27px, 4vw, 43px);
  line-height: 1.25;
}

.contact-bottom > a {
  background: var(--orange);
}

@media (max-width: 900px) {
  .contact-hero {
    padding: 60px 5%;
  }

  .contact-hero-art {
    flex-basis: 220px;
  }

  .contact-art-circle {
    width: 215px;
    height: 215px;
  }

  .contact-cup {
    font-size: 85px;
  }

  .contact-details {
    padding: 40px 5%;
    gap: 12px;
  }

  .contact-main {
    grid-template-columns: 1fr;
    gap: 40px;
    padding: 55px 5%;
  }
}

@media (max-width: 600px) {
  .contact-hero {
    flex-direction: column;
    align-items: flex-start;
    gap: 35px;
    padding: 48px 22px;
  }

  .contact-hero h1 {
    font-size: 43px;
    letter-spacing: -1.5px;
  }

  .contact-hero-content > p {
    font-size: 14px;
  }

  .contact-hero-art {
    align-self: center;
    flex-basis: auto;
  }

  .contact-art-circle {
    width: 190px;
    height: 190px;
  }

  .contact-cup {
    font-size: 72px;
  }

  .contact-details {
    grid-template-columns: 1fr;
    padding: 35px 20px;
    gap: 14px;
  }

  .contact-detail-card {
    padding: 24px 16px;
  }

  .contact-main {
    padding: 45px 18px;
    gap: 30px;
  }

  .contact-info h2 {
    font-size: 42px;
  }

  .contact-form-wrapper {
    padding: 23px 17px;
    border-radius: 11px;
  }

  .contact-form-heading h2 {
    font-size: 23px;
  }

  .contact-input-row {
    grid-template-columns: 1fr;
    gap: 19px;
  }

  .contact-field input,
  .contact-field select,
  .contact-field textarea {
    padding: 13px;
  }

  .contact-bottom {
    padding: 48px 22px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .contact-page *,
  .contact-page *::before,
  .contact-page *::after {
    transition: none !important;
  }
}
`;

export default function Contact() {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    subject: "General Enquiry",
    message: "",
  });

  // Replace with your actual WhatsApp number including country code.
  const whatsappNumber = "919876543210";

  const handleChange = (e) => {
    setForm((previous) => ({
      ...previous,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const message = `
Hello The Chai Theka Team!

Name: ${form.name}
Phone: ${form.phone}
Email: ${form.email}
Enquiry: ${form.subject}

Message:
${form.message}
    `.trim();

    const url = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;

    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <>
      <style>{styles}</style>

      <main className="contact-page">
        <section className="contact-hero">
          <div className="contact-hero-content">
            <span className="contact-tag">
              ☕ THE CHAI THEKA
            </span>

            <h1>
              Let's Have a <span>Chai &amp; Chat.</span>
            </h1>

            <p>
              Have a question, a business idea, or want to become
              our franchise partner? We'd love to hear from you.
            </p>

            <a href="#contact-form" className="contact-hero-btn">
              GET IN TOUCH <span>↗</span>
            </a>
          </div>

          <div className="contact-hero-art" aria-hidden="true">
            <div className="contact-art-circle">
              <span className="contact-steam">〰</span>
              <span className="contact-cup">☕</span>
              <span className="contact-art-text">
                CHAI • CHILL • REPEAT
              </span>
            </div>
          </div>
        </section>

        <section className="contact-details">
          <div className="contact-detail-card">
            <div className="contact-detail-icon">☎</div>
            <h3>Call Us</h3>
            <p>Have a quick question?</p>
            <a href="tel:+919876543210">+91 98765 43210</a>
          </div>

          <div className="contact-detail-card">
            <div className="contact-detail-icon">✉</div>
            <h3>Email Us</h3>
            <p>We'd love to hear from you.</p>
            <a href="mailto:hello@thechaitheka.com">
              hello@thechaitheka.com
            </a>
          </div>

          <div className="contact-detail-card">
            <div className="contact-detail-icon">♧</div>
            <h3>Franchise Enquiry</h3>
            <p>Let's grow together.</p>
            <a
              href={`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
                "Hi The Chai Theka Team, I am interested in your franchise opportunity."
              )}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              Explore Partnership ↗
            </a>
          </div>
        </section>

        <section className="contact-main" id="contact-form">
          <div className="contact-info">
            <span className="contact-tag">WE'RE ALL EARS</span>

            <h2>
              Got Something
              <br />
              <span>Brewing?</span>
            </h2>

            <p className="contact-info-description">
              Drop us a message and our team will get back to you.
              Whether it's feedback, an enquiry, or a big idea,
              let's start the conversation.
            </p>

            <div className="contact-info-note">
              <span className="contact-note-icon">✦</span>
              <div>
                <strong>Good conversations start here.</strong>
                <p>
                  Fill in the form and connect with our team on WhatsApp.
                </p>
              </div>
            </div>

            <a
              className="contact-whatsapp"
              href={`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
                "Hi The Chai Theka Team! I would like to get in touch."
              )}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              <span>◉</span> CHAT ON WHATSAPP ↗
            </a>
          </div>

          <div className="contact-form-wrapper">
            <div className="contact-form-heading">
              <h2>Send Us a Message</h2>
              <p>We just need a few details from you.</p>
            </div>

            <form className="contact-form" onSubmit={handleSubmit}>
              <div className="contact-input-row">
                <div className="contact-field">
                  <label htmlFor="contact-name">Your Name *</label>
                  <input
                    id="contact-name"
                    type="text"
                    name="name"
                    placeholder="Enter your full name"
                    value={form.name}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="contact-field">
                  <label htmlFor="contact-phone">Phone Number *</label>
                  <input
                    id="contact-phone"
                    type="tel"
                    name="phone"
                    placeholder="+91 00000 00000"
                    value={form.phone}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>

              <div className="contact-field">
                <label htmlFor="contact-email">Email Address *</label>
                <input
                  id="contact-email"
                  type="email"
                  name="email"
                  placeholder="you@example.com"
                  value={form.email}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="contact-field">
                <label htmlFor="contact-subject">
                  What can we help with?
                </label>
                <select
                  id="contact-subject"
                  name="subject"
                  value={form.subject}
                  onChange={handleChange}
                >
                  <option>General Enquiry</option>
                  <option>Franchise Opportunity</option>
                  <option>Business Partnership</option>
                  <option>Feedback &amp; Suggestions</option>
                  <option>Other</option>
                </select>
              </div>

              <div className="contact-field">
                <label htmlFor="contact-message">Your Message *</label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows="5"
                  placeholder="Tell us what's on your mind..."
                  value={form.message}
                  onChange={handleChange}
                  required
                />
              </div>

              <button type="submit" className="contact-submit">
                SEND MESSAGE <span>↗</span>
              </button>

              <p className="contact-form-footnote">
                Your message will open in WhatsApp for you to send.
              </p>
            </form>
          </div>
        </section>

        <section className="contact-bottom">
          <span>ONE CUP. ENDLESS CONVERSATIONS.</span>
          <h2>Every great connection starts with a hello.</h2>
          <a href="#contact-form">SAY HELLO ↗</a>
        </section>
      </main>
    </>
  );
}
