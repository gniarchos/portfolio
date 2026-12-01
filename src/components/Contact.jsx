import "./Contact.css"
import { Icon } from "@iconify/react"

export default function Contact() {
  return (
    <section
      className="contact-wrapper"
      id="contact"
      aria-labelledby="contact-heading"
    >
      <h1 className="section-title" id="contact-heading">
        Contact
      </h1>

      <div className="myEmail">
        <Icon icon="ic:round-mark-email-unread" aria-hidden="true" />
        <a href="mailto:giannisnrch@gmail.com">giannisnrch@gmail.com</a>
      </div>

      <form
        id="fs-frm"
        className="contact-form"
        name="simple-contact-form"
        acceptCharset="utf-8"
        action="https://formspree.io/f/xvonwkjr"
        method="post"
      >
        <div className="form-field">
          <label htmlFor="full-name">Full Name</label>
          <input
            type="text"
            name="name"
            id="full-name"
            placeholder="First and Last Name"
            required
          />
        </div>

        <div className="form-field">
          <label htmlFor="email-address">Email Address</label>
          <input
            type="email"
            name="_replyto"
            id="email-address"
            placeholder="email@domain.tld"
            required
          />
        </div>

        <div className="form-field">
          <label htmlFor="message">Message</label>
          <textarea
            rows={5}
            name="message"
            id="message"
            placeholder="Your message..."
            required
          />
        </div>

        <input
          type="hidden"
          name="_subject"
          id="email-subject"
          value="Contact Form Submission"
        />

        <button className="submit" type="submit">
          Send Message
        </button>
      </form>
    </section>
  )
}
