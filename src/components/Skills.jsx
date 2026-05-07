import { useState } from "react";

const skillsData = [
  { name: "React", category: "Frontend" },
  { name: "JavaScript", category: "Frontend" },
  { name: "HTML", category: "Frontend" },
  { name: "CSS", category: "Frontend" },

  { name: "Git", category: "Tools" },
  { name: "VS Code", category: "Tools" },
  { name: "Postman", category: "Tools" },

  { name: "Manual Testing", category: "Testing" },
  { name: "API Testing", category: "Testing" },
  { name: "Automation (Basics)", category: "Testing" },
];

export default function Skills() {
  const [selectedCategory, setSelectedCategory] = useState("All");

  const filteredSkills =
    selectedCategory === "All"
      ? skillsData
      : skillsData.filter(
          (skill) => skill.category === selectedCategory
        );

  return (
    <section style={{ padding: "20px" }}>
      <h2>Skills</h2>

      {/* Filter Buttons */}
      <div style={{ marginBottom: "15px" }}>
        {["All", "Frontend", "Tools", "Testing"].map((cat) => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            style={{
              marginRight: "10px",
              padding: "6px 12px",
              background:
                selectedCategory === cat ? "#333" : "#ccc",
              color:
                selectedCategory === cat ? "#fff" : "#000",
              border: "none",
              cursor: "pointer",
            }}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Skills List */}
      <ul>
        {filteredSkills.map((skill, index) => (
          <li key={index}>
            {skill.name} ({skill.category})
          </li>
        ))}
      </ul>
    </section>
  );
}