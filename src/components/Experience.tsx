import { Fragment, useRef } from "react";
import { experienceGroups } from "../data/experience";
import { useTimelineProgress } from "../hooks/useTimelineProgress";
import type { TimelineGroup } from "../types";
import GroupHeading from "./GroupHeading";
import Section from "./Section";
import TimelineItem from "./TimelineItem";

function Timeline({ group }: { group: TimelineGroup }) {
  const ref = useRef<HTMLDivElement>(null);
  useTimelineProgress(ref);

  return (
    <div
      ref={ref}
      className="group/timeline relative before:absolute before:inset-y-0 before:left-1/2 before:w-0.5 before:-translate-x-1/2 before:bg-white/18 after:absolute after:top-0 after:left-1/2 after:h-(--timeline-progress,0px) after:w-0.5 after:-translate-x-1/2 after:bg-accent"
    >
      {/* Titik bercahaya di ujung garis oranye */}
      <span
        aria-hidden="true"
        className="absolute top-(--timeline-progress,0px) left-1/2 z-2 hidden size-4 -translate-1/2 rounded-full bg-accent shadow-[0_0_14px_var(--color-accent)] group-data-ready/timeline:block"
      />
      <ol>
        {group.entries.map((entry, index) => (
          <TimelineItem key={entry.id} entry={entry} index={index} />
        ))}
      </ol>
    </div>
  );
}

export default function Experience() {
  return (
    <Section id="experience" title="Experience">
      {experienceGroups.map((group) => (
        <Fragment key={group.title}>
          <GroupHeading>{group.title}</GroupHeading>
          <Timeline group={group} />
        </Fragment>
      ))}
    </Section>
  );
}
