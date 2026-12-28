import React from 'react';
import { motion } from 'framer-motion';
import ProjectCard from './ProjectCard';

const projects = [
  {
    title: 'RMFPL Production',
    description: 'Digitized 90% of production record-keeping with a touch-friendly React interface and capacity warnings. Built authenticated Express.js APIs backed by Prisma and PostgreSQL, with role-based access and audit logs.',
    url: 'https://github.com/eshita241/rmfpl_prod',
    linkLabel: 'GitHub',
  },
  {
    title: 'Windows TCP Chat Server',
    description: 'Built a single-client IPv4 chat server in C++ with Winsock 2. Added diagnostics for Winsock initialization, socket creation, and failures when binding or listening.',
    url: 'https://github.com/eshita241/chatApplication',
    linkLabel: 'GitHub',
  },
  {
    title: 'UniPool',
    description: 'Built ride creation and booking services in Go Fiber and integrated authentication for 600+ active users. Refined the React Native app’s ride-sharing flows based on commuter needs.',
    url: 'https://play.google.com/store/apps/details?id=com.carpoolitapp&hl=en_IN',
    linkLabel: 'Google Play',
  },
];

export default function ProjectSection() {
  return (
    <section id="projects" className="flex scroll-mt-24 flex-col items-center justify-center px-4 py-20">
      <h2 className="mt-10 mb-9 text-center font-sans text-4xl/tight font-bold text-white sm:mb-14 sm:text-5xl/tight lg:text-6xl/tight">My Projects</h2>
      <motion.div
        initial={{ y: 12, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 2 }}
        className="grid w-full max-w-5xl gap-7 md:grid-cols-2 lg:grid-cols-3"
      >
        {projects.map((project) => <ProjectCard key={project.title} {...project} />)}
      </motion.div>
    </section>
  );
}
