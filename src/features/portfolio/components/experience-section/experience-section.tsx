'use client';

import { useState } from 'react';

import { ShowMore } from '@/components/ui/show-more';
import { SectionHeader } from '@/features/portfolio/components/section-header';

import { ExperienceTimeline } from './experience-timeline';

const EXP_LIMIT = 4;
const experiencesData = [
  {
    id: 1,
    badge: 'Education',
    jobtitle: 'B.S. in Computer Science',
    timeperiod: '2021 — 2025',
    workplace: 'Universitas Tanjungpura, Pontianak',
    tags: ['GPA 3.74'],
  },
  {
    id: 2,
    badge: 'Research',
    jobtitle: 'Embedded Systems Engineer — PKM-RE',
    timeperiod: 'May — Jul 2024',
    workplace: 'Tim Peras Jeruk',
    tags: ['Embedded Systems'],
    description:
      'Responsible for embedded hardware development and system integration for a research project on Pontianak orange flavor analysis using a Raspberry Pi Camera.',
    highlights: [
      'Contributed to a research project funded nationally by Belmawa DIKTI through the Student Creativity Program (PKM-RE).',
      'Configured Raspberry Pi hardware, including wiring and sensor setup.',
      'Integrated camera and sensor data acquisition with the computational analysis model.',
    ],
  },
  {
    id: 3,
    badge: 'Organization',
    jobtitle: 'Team Lead & Core Programmer — KRSBI-B Division',
    timeperiod: '2023 — 2024',
    workplace: 'Team Robotic FT UNTAN',
    tags: ['Robotics', 'ROS 2', 'Computer Vision', 'Edge Computing'],
    description:
      'Responsible for leading the robotics team and researching edge-based computer vision and robot control using NVIDIA Jetson Nano, ROS 2, and SSD object detection.',
    highlights: [
      "Led the team in developing and improving the competition robot's software and hardware systems.",
      'Researched edge computing with NVIDIA Jetson Nano, integrating ROS 2 and SSD-based object detection for onboard computer vision and robot control.',
    ],
  },
  {
    id: 4,
    badge: 'Organization',
    jobtitle: 'Core Programmer — KRSBI-B Division',
    timeperiod: '2022 — 2023',
    workplace: 'Team Robotic FT UNTAN',
    tags: ['Robotics', 'Python', 'OpenCV', 'GUI Development'],
    description:
      'Responsible for robot control application development, color-based computer vision, and Arduino serial communication.',
    highlights: [
      'Built a desktop basestation to control two soccer robots simultaneously over Wi-Fi.',
      'Implemented OpenCV color detection to identify the ball, goals, robots, and obstacles.',
      "Converted detected objects' pixel coordinates into approximate real-world positions through camera calibration and transmitted them to Arduino via serial communication.",
    ],
  },
];

export function ExperienceSection() {
  const [expanded, setExpanded] = useState(false);
  const countExp = Math.max(0, experiencesData.length - EXP_LIMIT);
  const visibleExp = expanded ? experiencesData : experiencesData.slice(0, EXP_LIMIT);

  return (
    <section id="experiences" className="section-container">
      <div className="content-container layout">
        <SectionHeader index="02" title="Experiences" note="where systems are born" />

        <div className="mt-8 flex flex-col" aria-label="experiences">
          {visibleExp.map((exp, index) => (
            <ExperienceTimeline
              key={exp.id}
              exp={exp}
              isFirst={index === 0}
              isLast={index === visibleExp.length - 1}
            />
          ))}
        </div>

        <ShowMore
          expanded={expanded}
          hiddenCount={countExp}
          onToggle={() => setExpanded((prev) => !prev)}
        />
      </div>
    </section>
  );
}
