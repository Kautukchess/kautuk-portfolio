import { useId } from "react";

/**
 * The decision map: context, a choice between two routes, then shipping. Given a stage
 * (1 opening, 2 middlegame, 3 endgame), the parts of that stage stay lit and the rest dim.
 */
export function DecisionPath({
  compact = false,
  stage = 0,
}: {
  compact?: boolean;
  stage?: number;
}) {
  const titleId = useId();

  return (
    <figure
      className={`decision-map${compact ? " decision-map-compact" : ""}`}
      data-stage={stage || undefined}
    >
      <svg
        className="decision-map-drawing"
        viewBox="0 0 520 250"
        role="img"
        aria-labelledby={titleId}
      >
        <title id={titleId}>
          A decision path from context, through a choice, to delivery, with an alternative
          considered.
        </title>
        <path
          className="decision-route-alternative"
          data-step="2"
          pathLength="1"
          d="M46 98H190C242 98 246 176 300 176H454"
        />
        <path
          className="decision-route-chosen"
          data-step="2 3"
          pathLength="1"
          d="M46 98H190C242 98 246 62 300 62H454"
        />
        <circle className="decision-node" data-step="1" cx="46" cy="98" r="8" />
        <circle
          className="decision-node decision-node-active"
          data-step="2"
          cx="190"
          cy="98"
          r="8"
        />
        <circle
          className="decision-node decision-node-active"
          data-step="3"
          cx="454"
          cy="62"
          r="8"
        />
        <circle className="decision-node" data-step="2" cx="454" cy="176" r="8" />
        <text className="decision-map-label" data-step="1" x="46" y="137" textAnchor="middle">
          Context
        </text>
        <text className="decision-map-label" data-step="2" x="190" y="137" textAnchor="middle">
          Choice
        </text>
        <text className="decision-map-label" data-step="3" x="454" y="101" textAnchor="middle">
          Ship
        </text>
        <text
          className="decision-map-label decision-map-muted"
          data-step="2"
          x="454"
          y="215"
          textAnchor="middle"
        >
          Alternative
        </text>
        {/* The move marks, shown while the middlegame is picked. */}
        <text className="decision-mark" x="352" y="48" textAnchor="middle">
          !! chosen
        </text>
        <text className="decision-mark decision-mark-dubious" x="352" y="200" textAnchor="middle">
          ?! ruled out
        </text>
      </svg>
      <figcaption className="decision-map-caption">
        Understand the problem. Weigh the cost. Leave the next person a clear handoff.
      </figcaption>
    </figure>
  );
}
