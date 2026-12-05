import { useRef } from "react";
import { experienceGroups } from "../data/experience";
import { useTimelineProgress } from "../hooks/useTimelineProgress";
import type { TimelineGroup } from "../types";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import TimelineItem from "./TimelineItem";

function Timeline({ group }: { group: TimelineGroup }) {
  const ref = useRef<HTMLDivElement>(null);
  useTimelineProgress(ref);

  return (
    <div className="timeline" ref={ref}>
      <ol className="timeline-list">
        {group.entries.map((entry, index) => (
          <TimelineItem key={entry.id} entry={entry} index={index} />
        ))}
      </ol>
    </div>
  );
}

export default function Experience() {
  return (
    <section id="experience" className="sec">
      <div className="container">
        <SectionHeading text="Experience" className="experience-title" />
        {experienceGroups.map((group) => (
          <div key={group.title}>
            <Reveal as="h3" className="experience-group">
              {group.title}
            </Reveal>
            <Timeline group={group} />
          </div>
        ))}
      </div>
    </section>
  );
}