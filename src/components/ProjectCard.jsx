import React from "react";

function ProjectCard({ image, title, description, tags, github, demo }) {
  return (
    <div className="overflow-hidden rounded-xl border border-white/10 bg-white/5 transition-transform duration-300 hover:scale-105">
      <div className="h-48 overflow-hidden bg-white/5">
        <img src={image} alt={title} className="h-full w-full object-cover" />
      </div>

      <div className="p-5">
        <h3 className="text-xl font-bold text-white">{title}</h3>

        <p className="mt-2 text-sm leading-6 text-gray-400">{description}</p>

        <div className="mt-4 flex flex-wrap gap-2">
          {tags.map((tag) => (
            <span
              key={tag}
              className="rounded-md border border-purple-500/20 bg-purple-500/10 px-2.5 py-1 text-xs text-purple-300"
            >
              {tag}
            </span>
          ))}
        </div>

        <div className="mt-5 flex gap-3">
          <a
            href={github}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-lg border border-white/10 px-4 py-2 text-sm text-white transition hover:bg-white/10"
          >
            GitHub
          </a>

          <a
            href={demo}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-lg bg-purple-600 px-4 py-2 text-sm text-white transition hover:bg-purple-500"
          >
            Live Demo
          </a>
        </div>
      </div>
    </div>
  );
}

export default ProjectCard;
