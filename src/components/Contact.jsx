import React, { useState } from 'react';
import { TbBrandGithub } from "react-icons/tb";
import { FiLinkedin } from "react-icons/fi";
import { FaMedium } from "react-icons/fa6";

const fieldClasses = 'w-full min-w-0 rounded-md border-2 border-green bg-grey px-3 py-3 text-base leading-relaxed text-white';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prevState => ({
      ...prevState,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const { name, email, subject, message } = formData;
    const mailtoLink = `mailto:eshitachokhani@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(`Name: ${name}\nEmail: ${email}\nMessage: ${message}`)}`;
    window.location.href = mailtoLink;
  };

  return (
    <section id="contact" className="scroll-mt-24 px-4 py-20 text-center sm:px-6">
      <div className="mx-auto w-full max-w-[44rem]">
        <h2 className="mb-8 font-sans text-4xl/tight font-bold text-white sm:mb-12 sm:text-5xl/tight">
          Say Hello!
        </h2>
        <form className="flex w-full flex-col gap-4 sm:gap-6" onSubmit={handleSubmit}>
          <input type="text" name="name" aria-label="Name" value={formData.name} onChange={handleChange} placeholder="Name" className={fieldClasses} />
          <input type="text" name="subject" aria-label="Subject" value={formData.subject} onChange={handleChange} placeholder="Subject" className={fieldClasses} />
          <textarea name="message" aria-label="Message" rows={4} value={formData.message} onChange={handleChange} placeholder="Message" className={fieldClasses + ' resize-y'} />
          <button type="submit" className="min-h-11 max-w-full self-center rounded-full border-2 border-green bg-green bg-opacity-5 px-6 py-3 text-center text-sm font-semibold leading-snug text-white transition hover:bg-opacity-20 sm:px-8 sm:text-base">
            Get in Touch
          </button>
        </form>
        <div className="flex flex-wrap justify-center gap-6 py-7 text-white sm:gap-10 xl:hidden">
          <a href="https://github.com" target="_blank" rel="noreferrer">
            <span className="w-10 h-10 text-xl bg-grey  rounded-full inline-flex items-center justify-center hover:bg-dark_green hover:bg-opacity-25 hover:text-green cursor-pointer hover:-translate-y-2 transition-all duration-300">
              <TbBrandGithub />
            </span>
          </a>
          <a href="https://linkedin.com/in/eshita-chokhani-16098b24a" target="_blank" rel="noreferrer">
            <span className="w-10 h-10 text-xl bg-grey hover:bg-dark_green hover:bg-opacity-25 rounded-full inline-flex items-center justify-center hover:text-green cursor-pointer hover:-translate-y-2 transition-all duration-300">
              <FiLinkedin />
            </span>
          </a>
          <a href="https://medium.com/@eshitachokhani" target="_blank" rel="noreferrer">
            <span className="w-10 h-10 text-xl bg-grey  rounded-full inline-flex items-center justify-center hover:bg-dark_green hover:bg-opacity-25 hover:text-green cursor-pointer hover:-translate-y-2 transition-all duration-300">
              <FaMedium />
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}
