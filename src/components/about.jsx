import React from 'react';
import { FiCode, FiCpu, FiLayers, FiSmartphone, FiZap } from 'react-icons/fi';
import SectionHeading from './SectionHeading';

const capabilities = [
  { title: 'Web development', tools: 'React, Next.js, Tailwind CSS', icon: FiCode },
  { title: 'Backend development', tools: 'Python, Go, Node.js, SQL', icon: FiLayers },
  { title: 'Mobile development', tools: 'React Native', icon: FiSmartphone },
  { title: 'Cloud fundamentals', tools: 'AWS architecture', icon: FiCpu },
];

export default function About() {
  return (
    <section className="page-section" id="about" aria-labelledby="about-title">
      <SectionHeading id="about-title" icon={FiZap} title="Capabilities">
        I build web and mobile software, from the interface people use to the services behind it.
      </SectionHeading>
      <ul className="skills-grid">
        {capabilities.map(({ title, tools, icon: Icon }) => (
          <li className="skill-card" key={title}>
            <Icon aria-hidden="true" />
            <div><h3>{title}</h3><p>{tools}</p></div>
          </li>
        ))}
      </ul>
      <p className="about-note">
        B.Tech in Information Technology, VIT · AWS Certified Solutions Architect – Associate
      </p>
    </section>
  );
}
