import React from 'react';
import { FaGithub, FaLinkedin, FaMedium } from 'react-icons/fa';

export default function Contact() {
  return <section className="page-section contact-section" id="contact" aria-labelledby="contact-title"><div><p className="section-number">05 /</p><h2 id="contact-title">let’s connect</h2></div><div><p className="contact-copy">Ideas, collaboration, or a good conversation about building things — I’d love to hear from you.</p><a className="intro-link" href="mailto:eshitachokhani@gmail.com">Say hello <span aria-hidden="true">↗</span></a></div><div className="contact-links"><a href="https://github.com/eshita241" target="_blank" rel="noopener noreferrer"><FaGithub aria-hidden="true" /> GitHub <span aria-hidden="true">↗</span></a><a href="https://linkedin.com/in/eshita-chokhani-16098b24a" target="_blank" rel="noopener noreferrer"><FaLinkedin aria-hidden="true" /> LinkedIn <span aria-hidden="true">↗</span></a><a href="https://medium.com/@eshitachokhani" target="_blank" rel="noopener noreferrer"><FaMedium aria-hidden="true" /> Medium <span aria-hidden="true">↗</span></a></div></section>;
}
