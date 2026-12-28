"use client";
import React, { useState } from 'react';
import TabButton from './TabButton';
import { TiArrowForward } from "react-icons/ti";
import { TypeAnimation } from 'react-type-animation';

const data = [
  {
    title: "Skills",
    id: "skills",
    content: (
      <ul className='mx-auto grid max-w-xs grid-cols-2 gap-x-2 gap-y-1 text-left font-mono text-sm text-white'>
        <li className='flex items-center gap-[0.45rem] sm:text-[1.1rem] xsm:text-[14.5px]'><span className='text-green text-xl'><TiArrowForward /></span> React</li>
          <li className='flex items-center gap-[0.45rem] sm:text-[1.1rem] xsm:text-[14.5px] '><span className='text-green text-xl'><TiArrowForward />
          </span> Python</li>
          <li className='flex items-center gap-[0.45rem] sm:text-[1.1rem] xsm:text-[14.5px]'><span className='text-green text-xl'><TiArrowForward />
          </span> Next.js</li>
          <li className='flex items-center gap-[0.45rem] sm:text-[1.1rem] xsm:text-[14.5px] tracking-tight'><span className='text-green text-xl'><TiArrowForward />
          </span> React Native</li>
          <li className='flex items-center gap-[0.45rem] sm:text-[1.1rem] xsm:text-[14.5px]'><span className='text-green text-xl'><TiArrowForward />
          </span> C</li>
          <li className='flex items-center gap-[0.45rem] sm:text-[1.1rem] xsm:text-[14.5px]'><span className='text-green text-xl'><TiArrowForward />
          </span> C++</li>
          <li className='flex items-center gap-[0.45rem] sm:text-[1.1rem] xsm:text-[14.5px]'><span className='text-green text-xl'><TiArrowForward />
          </span> Java</li>
          <li className='flex items-center gap-[0.45rem] sm:text-[1.1rem] xsm:text-[14.5px]'><span className='text-green text-xl'><TiArrowForward />
          </span> Javascript</li>
          <li className='flex items-center gap-[0.45rem] sm:text-[1.1rem] xsm:text-[14.5px] tracking-tight'><span className='text-green text-xl'><TiArrowForward />
          </span> Tailwind CSS</li>
          <li className='flex items-center gap-[0.45rem] sm:text-[1.1rem] xsm:text-[14.5px]'><span className='text-green text-xl'><TiArrowForward />
          </span> SQL</li>

      </ul>
    ),
  },
  {
    title: "Education",
    id: "education",
    content: (
      <div>
        <h1 className='text-white font-mono font-bold'>Vellore Institute of Technology, Vellore, Tamil Nadu. </h1>
        <p className=' text-light font-mono'>B.Tech in Information Technology. (2022-2026)</p>
        <br/>
        <h1 className='text-white font-mono font-bold'>Mahadevi Birla World Academy, Kolkata, West Bengal </h1>
        <p className='text-light font-mono'>High School Diploma. (2008-2021)</p>
      </div>
    ),
  },
];

const About = () => {
  const [tab, setTab] = useState("skills"); 
 

  const handleTabChange = (selectedTab) => {
    if (tab === selectedTab && data.filter(item => tab === item.id).length === 1) {
      return;
    }

    setTab((prevTab) => (prevTab === selectedTab ? "" : selectedTab));
  };

  

  return (
    <section id="about" className="mx-auto max-w-5xl scroll-mt-24 px-4 py-20 sm:px-8">
      <div className="grid items-center justify-items-center gap-8 lg:grid-cols-[auto_minmax(0,1fr)] lg:gap-12">
        <img
          src="/images/my_image.jpg"
          alt="Eshita Chokhani"
          className="aspect-square w-[190px] max-w-full rounded-full border-4 border-green bg-grey object-cover sm:w-[230px] lg:w-[280px]"
        />
        <div className="w-full min-w-0 text-center">
          <h2 className="mb-4 font-sans text-4xl/tight font-bold text-white sm:text-5xl/tight lg:text-6xl/tight">About Me</h2>
          <TypeAnimation
            className="block font-mono text-sm leading-relaxed text-white sm:text-base"
            sequence={[
              "I graduated from Vellore Institute of Technology (VIT) in 2026 with a B.Tech in Information Technology. I’ve built full-stack web and mobile apps, competed in hackathons, and earned the AWS Certified Solutions Architect – Associate certification. Outside of work, I write and experiment with new tools.",
              1000,
            ]}
            wrapper="span"
            speed={85}
            repeat={Infinity}
          />
          <div className="mt-8 flex flex-wrap justify-center gap-4 font-mono text-sm sm:text-base">
            {data.map((item) => (
              <TabButton key={item.id} selectTab={() => handleTabChange(item.id)} active={tab === item.id}>
                {item.title}
              </TabButton>
            ))}
          </div>
          <div className="mt-4">
            {data.find((item) => item.id === tab)?.content}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
