import React from "react";
import ProjectCard from "./ProjectCard";
import Section from "./Section";

function Projects() {
  return (
    <Section id="projects">
      <div className="mx-auto w-full max-w-7xl px-8 py-12">
        <p className="text-sm font-medium text-purple-400">• My Projects</p>

        <h2 className="mt-2 text-3xl font-bold text-white">
          Things I've built
        </h2>

        <div className="mt-8 grid grid-cols-3 gap-6">
          <ProjectCard  
            image=""
            title="Project 1"
            description="A short description of the project goes here."
            tags={["React", "Tailwind CSS", "Supabase"]}
            github="#"
            demo="#"
          />

          <ProjectCard
            image=""
            title="Project 2"
            description="A short description of the project goes here."
            tags={["React", "JavaScript"]}
            github="#"
            demo="#"
          />

          <ProjectCard
            image=""
            title="Project 3"
            description="A short description of the project goes here."
            tags={["HTML", "CSS", "JavaScript"]}
            github="#"
            demo="#"
          />
        </div>
      </div>
    </Section>
  );
}

export default Projects;
