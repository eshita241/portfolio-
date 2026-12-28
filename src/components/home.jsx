import React from 'react';
import { motion } from 'framer-motion';
import { FaMedium } from 'react-icons/fa6';
import { IoDocumentTextOutline } from 'react-icons/io5';

const linkClasses = 'inline-flex min-h-11 max-w-full items-center justify-center gap-2 rounded-full border-2 border-green bg-green bg-opacity-5 px-5 py-2 text-center font-mono text-sm font-medium text-white transition hover:bg-opacity-20 sm:px-7 sm:text-base';

export default function Home() {
  return (
    <section id="home" className="grid min-h-[min(80svh,44rem)] place-items-center px-4 pb-16 pt-32 text-center sm:pb-24 sm:pt-40">
      <motion.div
        initial={{ y: 24, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.6 }}
        className="w-full min-w-0"
      >
        <p className="font-mono text-lg font-medium tracking-tight text-green">Hi, my name is</p>
        <h1 className="mt-4 text-balance font-sans text-[clamp(1.875rem,7vw,3.8rem)] font-bold leading-tight text-white">
          Eshita Chokhani
        </h1>
        <p className="mx-auto mt-5 max-w-4xl text-balance text-[clamp(1.35rem,4vw,2.4rem)] font-bold leading-tight text-text2">
          I build cool things - and I make sure they matter.
        </p>
        <p className="mx-auto mt-5 max-w-xl font-mono text-sm leading-relaxed text-text2 sm:text-base">
          I like making complicated workflows simpler and building software people can rely on.
        </p>
        <div className="mt-7 flex flex-wrap items-center justify-center gap-3 sm:gap-4">
          <a href="https://medium.com/@eshitachokhani" target="_blank" rel="noopener noreferrer" className={linkClasses}>
            <FaMedium className="shrink-0" aria-hidden="true" />
            My blog
          </a>
          <a href="/assets/Eshita_Chokhani_Resume.pdf" target="_blank" rel="noopener noreferrer" className={linkClasses}>
            <IoDocumentTextOutline className="shrink-0" aria-hidden="true" />
            Resume
          </a>
        </div>
      </motion.div>
    </section>
  );
}
