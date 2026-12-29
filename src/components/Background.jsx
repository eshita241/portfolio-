import React, { useState } from 'react';
import { FiLayers } from 'react-icons/fi';
import SectionHeading from './SectionHeading';
import { projects } from './projects';

const skillGroups = [
  { title: 'Languages', skills: ['JavaScript', 'TypeScript', 'Go', 'C++', 'Python', 'SQL', 'C', 'Java'] },
  { title: 'Interfaces', skills: ['React', 'React Native', 'Expo', 'Next.js', 'Tailwind CSS'] },
  { title: 'Services & systems', skills: ['Node.js', 'Express.js', 'Go Fiber', 'Firebase Auth', 'Winsock 2', 'TCP/IP'] },
  { title: 'Data & cloud', skills: ['Prisma', 'GORM', 'PostgreSQL', 'AWS architecture'] },
];

const mappedSkills = new Set(projects.flatMap(({ skills }) => skills));

export default function Background() {
  const [selectedSkill, setSelectedSkill] = useState(null);
  const matchedProjects = projects.filter(({ skills }) => skills.includes(selectedSkill));

  return (
    <section className="page-section background-section" id="about" aria-labelledby="background-title">
      <SectionHeading id="background-title" icon={FiLayers} title="Background">
        The tools I use and where I studied.
      </SectionHeading>

      <div className="background-pages">
        <div className="background-row">
          <h3>Skills</h3>
          <dl className="skill-index">
            {skillGroups.map(({ title, skills }) => (
              <div key={title}>
                <dt>{title}</dt>
                <dd>{skills.map((skill) => mappedSkills.has(skill) ? (
                  <button
                    key={skill}
                    type="button"
                    aria-pressed={selectedSkill === skill}
                    aria-controls="skill-projects"
                    onClick={() => setSelectedSkill((current) => current === skill ? null : skill)}
                  >{skill}</button>
                ) : <span key={skill}>{skill}</span>)}</dd>
              </div>
            ))}
          </dl>
          <p id="skill-projects" className="skill-projects" aria-live="polite">
            {selectedSkill ? (
              <>
                <strong>{selectedSkill}</strong>
                {matchedProjects.map(({ id, title }) => <a key={id} href={`#${id}`}>{title}</a>)}
              </>
            ) : 'Select a linked skill to see where I used it.'}
          </p>
        </div>

        <div className="background-row">
          <h3>Education</h3>
          <ul className="education-list">
            <li>
              <h4>Vellore Institute of Technology</h4>
              <p>B.Tech in Information Technology · 2022–2026</p>
            </li>
            <li>
              <h4>Mahadevi Birla World Academy</h4>
              <p>High school · Kolkata · 2008–2021</p>
            </li>
          </ul>
          <div className="education-certification">
            <h4>Certification</h4>
            <p>AWS Certified Solutions Architect – Associate</p>
          </div>
        </div>
      </div>
    </section>
  );
}
