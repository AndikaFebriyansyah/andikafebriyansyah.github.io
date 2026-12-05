import { formatMonth } from "../lib/format";
import type { TimelineEntry, TimelineIcon } from "../types";
import { EducationIcon, TeamIcon, WorkIcon } from "./icons";

const icons: Record<TimelineIcon, () => React.JSX.Element> = {
  team: () => <TeamIcon />,
  work: () => <WorkIcon />,
  education: () => <EducationIcon />,
};

interface Props {
  entry: TimelineEntry;
  index: number;
}

export default function TimelineItem({ entry, index }: Props) {
  const side = index % 2 === 0 ? "right" : "left";
  const renderIcon = icons[entry.icon];

  return (
    <li className="timeline-item" data-side={side}>
      <span className="timeline-node" aria-hidden="true">
        {renderIcon()}
      </span>

      <article className="exp-card">
        <div className="exp-head">
          <div className="exp-head-text">
            <p className="exp-location">{entry.location}</p>
            <h4 className="exp-role">{entry.role}</h4>
            <p className="exp-org">{entry.org}</p>
            <ul className="exp-badges">
              {entry.badges.map((badge) => (
                <li key={badge}>{badge}</li>
              ))}
            </ul>
            <p className="exp-date">
              <time dateTime={entry.start}>{formatMonth(entry.start)}</time>
              {" – "}
              <time dateTime={entry.end}>{formatMonth(entry.end)}</time>
            </p>
          </div>
        </div>

        <p className="exp-desc">{entry.description}</p>

        <div className="exp-achv">
          <h5 className="exp-achv-title">Key Achievements</h5>
          <ul>
            {entry.achievements.map((text) => (
              <li key={text}>{text}</li>
            ))}
          </ul>
        </div>

        {entry.link && (
          <a
            className="exp-link"
            href={entry.link.href}
            target="_blank"
            rel="noopener noreferrer"
          >
            {entry.link.label}
          </a>
        )}
      </article>
    </li>
  );
}