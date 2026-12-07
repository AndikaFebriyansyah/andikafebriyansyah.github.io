import { useState } from "react";
import { skillCategories } from "../data/skills";
import Certifications from "./Certifications";
import GroupHeading from "./GroupHeading";
import Reveal from "./Reveal";
import Section from "./Section";

export default function Skills() {
  const [activeId, setActiveId] = useState(skillCategories[0].id);
  const active = skillCategories.find((c) => c.id === activeId) ?? skillCategories[0];

  return (
    <Section id="skills" title="Skills">
      <GroupHeading>Technical Skills</GroupHeading>

      <Reveal className="mb-7 flex flex-wrap gap-3">
        {skillCategories.map((category) => {
          const isActive = category.id === activeId;
          return (
            <button
              key={category.id}
              type="button"
              aria-pressed={isActive}
              onClick={() => setActiveId(category.id)}
              className={`cursor-pointer rounded-full border-2 border-accent px-[1.4rem] py-[0.55rem] text-base transition-colors duration-200 ${
                isActive
                  ? "bg-accent text-[#12203a]"
                  : "text-white hover:bg-accent/25 focus-visible:bg-accent/25"
              }`}
            >
              {category.label}
            </button>
          );
        })}
      </Reveal>

      <Reveal className="grid grid-cols-[repeat(auto-fill,minmax(11rem,1fr))] gap-5">
        {active.items.map((item) => (
          <span
            key={item}
            className="rounded-[14px] border border-line bg-card px-4 py-[1.1rem] text-center text-[1.05rem] text-white transition duration-200 hover:-translate-y-0.75 hover:border-accent"
          >
            {item}
          </span>
        ))}
      </Reveal>

      <Certifications />
    </Section>
  );
}
