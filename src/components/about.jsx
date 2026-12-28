import React, { useState } from 'react';
import { FiCode, FiCpu, FiLayers, FiSmartphone, FiZap } from 'react-icons/fi';
import SectionHeading from './SectionHeading';
import TabButton from './TabButton';

const capabilities = [
  { title: 'Web development', tools: 'React, Next.js, JavaScript, Tailwind CSS', icon: FiCode },
  { title: 'Backend development', tools: 'Python, Go, Node.js, SQL, C, C++, Java', icon: FiLayers },
  { title: 'Mobile development', tools: 'React Native', icon: FiSmartphone },
  { title: 'Cloud fundamentals', tools: 'AWS architecture', icon: FiCpu },
];

export default function About() {
  const [showEducation, setShowEducation] = useState(false);

  return (
    <section className="page-section" id="about" aria-labelledby="about-title">
      <SectionHeading id="about-title" icon={FiZap} title="Capabilities">
        I graduated from Vellore Institute of Technology (VIT) in 2026 with a B.Tech in Information Technology. I’ve built full-stack web and mobile apps, competed in hackathons, and earned the AWS Certified Solutions Architect – Associate certification. Outside of work, I write and experiment with new tools.
      </SectionHeading>
      <div className="about-options" role="group" aria-label="About details">
        <TabButton active={!showEducation} selectTab={() => setShowEducation(false)}>Skills</TabButton>
        <TabButton active={showEducation} selectTab={() => setShowEducation(true)}>Education</TabButton>
      </div>
      {showEducation ? (
        <ul className="education-list">
          <li>
            <h3>Vellore Institute of Technology, Vellore, Tamil Nadu</h3>
            <p>B.Tech in Information Technology (2022–2026)</p>
          </li>
          <li>
            <h3>Mahadevi Birla World Academy, Kolkata, West Bengal</h3>
            <p>High School Diploma (2008–2021)</p>
          </li>
        </ul>
      ) : (
        <ul className="skills-grid">
          {capabilities.map(({ title, tools, icon: Icon }) => (
            <li className="skill-card" key={title}>
              <Icon aria-hidden="true" />
              <div><h3>{title}</h3><p>{tools}</p></div>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
