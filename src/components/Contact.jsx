import React from 'react';
import { FiGithub, FiLinkedin, FiMail, FiSend } from 'react-icons/fi';
import { FaMediumM } from 'react-icons/fa';
import SectionHeading from './SectionHeading';

export default function Contact() {
  return (
    <section className="page-section contact-section" id="contact" aria-labelledby="contact-title">
      <SectionHeading id="contact-title" icon={FiSend} title="Let’s connect">
        Have a project in mind or want to talk software? <a href="mailto:eshitachokhani@gmail.com">Send me a note.</a>
      </SectionHeading>
      <ul className="contact-links">
        <li><a href="https://linkedin.com/in/eshita-chokhani-16098b24a" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn (opens in a new tab)"><FiLinkedin aria-hidden="true" /></a></li>
        <li><a href="https://github.com/eshita241" target="_blank" rel="noopener noreferrer" aria-label="GitHub (opens in a new tab)"><FiGithub aria-hidden="true" /></a></li>
        <li><a href="https://medium.com/@eshitachokhani" target="_blank" rel="noopener noreferrer" aria-label="Medium (opens in a new tab)"><FaMediumM aria-hidden="true" /></a></li>
        <li><a href="mailto:eshitachokhani@gmail.com" aria-label="Email Eshita"><FiMail aria-hidden="true" /></a></li>
      </ul>
    </section>
  );
}
