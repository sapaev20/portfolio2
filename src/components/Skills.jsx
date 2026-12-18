import React from "react";
import Section from "./Section";
import SkillCard from "./SkillCard";
import { FaCss3, FaGithub, FaHtml5, FaJava, FaJs, FaReact } from "react-icons/fa";
import { RiTailwindCssFill } from "react-icons/ri";
import { DiResponsive } from "react-icons/di";

function Skills() {
  return (
    <Section id="skills">
      <div className="mx-auto w-full max-w-7xl px-8 py-8">
        <p className="text-sm font-medium text-purple-400">• My Skills</p>
        <div className="mt-3 grid grid-cols-6 gap-3 ">
          <SkillCard icon={<FaHtml5  className="text-orange-500" />} name="HTML5" level={90} />
          <SkillCard icon={<FaCss3  className="text-blue-500" />} name="CSS3" level={80} />
          <SkillCard icon={<FaJs  className="text-yellow-400" />} name="Java Script" level={75} />
          <SkillCard icon={<FaReact  className="text-cyan-400" />} name="React" level={69} />
          <SkillCard icon={<RiTailwindCssFill className="text-cyan-400"  />} name="Tailwind CSS" level={69} />
          <SkillCard icon={<FaGithub  className="text-white" />} name="Git & Github" level={55} />
          
        </div>
      </div>
    </Section>
  );
}

export default Skills;
