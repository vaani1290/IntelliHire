import React, { useState } from "react";

type Props = {
  skills: string[];
  onUpdate: (skills: string[]) => void;
};

export default function SkillEditor({ skills, onUpdate }: Props) {
  const [newSkill, setNewSkill] = useState("");

  const addSkill = () => {
    if (newSkill.trim() !== "") {
      onUpdate([...skills, newSkill.trim()]);
      setNewSkill("");
    }
  };

  return (
    <div className="p-4 border rounded-md bg-gray-50">
      <h3 className="font-semibold mb-2">Edit Skills</h3>
      <div className="flex gap-2 mb-2">
        <input
          value={newSkill}
          onChange={(e) => setNewSkill(e.target.value)}
          className="border px-2 py-1 rounded-md w-full"
          placeholder="Enter skill"
        />
        <button
          onClick={addSkill}
          className="px-3 py-1 bg-blue-500 text-white rounded-md"
        >
          Add
        </button>
      </div>
      <div className="flex flex-wrap gap-2">
        {skills.map((skill, idx) => (
          <span
            key={idx}
            className="px-2 py-1 text-sm bg-green-100 text-green-700 rounded-md"
          >
            {skill}
          </span>
        ))}
      </div>
    </div>
  );
}
