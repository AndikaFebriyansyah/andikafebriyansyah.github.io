import { useState } from "react";
import { skillCategories } from "../data/skills";
import Certifications from "./Certifications";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

export default function Skills() {
  const [activeId, setActiveId] = useState(skillCategories[0].id);
  const active = skillCategories.find((c) => c.id === activeId) ?? skillCategories[0];

  return (
    <section id="skills" className="sec">
      <div className="container">
        <SectionHeading text="Skills" className="skills-title" />

        <Reveal as="h3" className="skills-group">
          Technical Skills
        </Reveal>

        <Reveal className="tabs">
          {skillCategories.map((category) => (
            <button
              key={category.id}
              type="button"
              className={category.id === activeId ? "on" : undefined}
              aria-pressed={category.id === activeId}
              onClick={() => setActiveId(category.id)}
            >
              {category.label}
            </button>
          ))}
        </Reveal>

        <Reveal className="skill-grid">
          {active.items.map((item) => (
            <span key={item} className="pill">
              {item}
            </span>
          ))}
        </Reveal>

        <Certifications />
      </div>
    </section>
  );
}