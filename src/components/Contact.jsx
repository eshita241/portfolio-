import React from 'react';
import { FiGithub, FiLinkedin, FiMail, FiSend } from 'react-icons/fi';
import { FaMediumM } from 'react-icons/fa';
import SectionHeading from './SectionHeading';

export default function Contact() {
  const handleSubmit = (event) => {
    event.preventDefault();
    const fields = new FormData(event.currentTarget);
    const subject = encodeURIComponent(fields.get('subject'));
    const body = encodeURIComponent(`Name: ${fields.get('name')}\n\n${fields.get('message')}`);
    window.location.href = `mailto:eshitachokhani@gmail.com?subject=${subject}&body=${body}`;
  };

  return (
    <section className="page-section contact-section" id="contact" aria-labelledby="contact-title">
      <div>
        <SectionHeading id="contact-title" icon={FiSend} title="Let’s connect">
          Have a project in mind or want to talk software? <a href="mailto:eshitachokhani@gmail.com">Send me a note.</a>
        </SectionHeading>
        <ul className="contact-links">
          <li><a href="https://linkedin.com/in/eshita-chokhani-16098b24a" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn (opens in a new tab)"><FiLinkedin aria-hidden="true" /></a></li>
          <li><a href="https://github.com/eshita241" target="_blank" rel="noopener noreferrer" aria-label="GitHub (opens in a new tab)"><FiGithub aria-hidden="true" /></a></li>
          <li><a href="https://medium.com/@eshitachokhani" target="_blank" rel="noopener noreferrer" aria-label="Medium (opens in a new tab)"><FaMediumM aria-hidden="true" /></a></li>
          <li><a href="mailto:eshitachokhani@gmail.com" aria-label="Email Eshita"><FiMail aria-hidden="true" /></a></li>
        </ul>
      </div>
      <form className="contact-form" onSubmit={handleSubmit}>
        <input type="text" name="name" aria-label="Name" placeholder="Name" autoComplete="name" />
        <input type="text" name="subject" aria-label="Subject" placeholder="Subject" />
        <textarea name="message" aria-label="Message" placeholder="Message" rows={4} />
        <button type="submit">Get in Touch</button>
      </form>
    </section>
  );
}
