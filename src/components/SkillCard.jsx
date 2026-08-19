import React from "react";

function SkillCard({ icon, name, level }) {
  return (
    <div className="flex h-36 flex-col items-center justify-center rounded-lg border border-white/10 bg-white/5 px-3 transition-transform duration-300 hover:scale-110">
      <div className="text-4xl">{icon}</div>

      <p className="mt-2 text-sm font-medium text-white">{name}</p>

      <div className="mt-3 h-1.5 w-full rounded-full bg-white/10">
        <div
          className="h-full rounded-full bg-purple-500"
          style={{ width: `${level}%` }}
        ></div>
      </div>
    </div>
  );
}

export default SkillCard;
