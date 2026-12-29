"use client";

import { useState, type AnimationEvent } from "react";
import { SEARCH_JOURNEYS } from "@/lib/searchJourneys";

/** Animation CSS (globals.css) dont la fin déclenche l'exemple suivant. */
const SCENE_ANIMATION = "flow-scene";

const QUERY_PATH = "M85 48C85 115 140 115 219 115";
const CANDIDATE_ROWS = [
  { y: 50, path: "M291 115C325 115 315 50 346 50" },
  { y: 115, path: "M291 115H346" },
  { y: 180, path: "M291 115C325 115 315 180 346 180" },
];
/** Barres représentant le vecteur calculé par le modèle. */
const VECTOR_BARS = [
  { x: 235, height: 18 },
  { x: 245, height: 34 },
  { x: 255, height: 24 },
  { x: 265, height: 40 },
  { x: 275, height: 14 },
];

/** Parcours animé d'une recherche : requête, sens, puis texte le plus proche. */
export default function SearchFlow() {
  const [journeyIndex, setJourneyIndex] = useState(0);
  const { query, candidates, matchIndex } = SEARCH_JOURNEYS[journeyIndex];

  function handleAnimationEnd(event: AnimationEvent<SVGSVGElement>) {
    if (event.animationName === SCENE_ANIMATION) {
      setJourneyIndex((index) => (index + 1) % SEARCH_JOURNEYS.length);
    }
  }

  return (
    <svg
      // La clé recrée le SVG pour rejouer toutes les animations ensemble.
      key={journeyIndex}
      viewBox="0 0 560 210"
      aria-hidden="true"
      onAnimationEnd={handleAnimationEnd}
      className="flow-scene mx-auto w-full max-w-xl text-[20px]"
    >
      <g fill="none" strokeWidth="2">
        <path
          d={QUERY_PATH}
          pathLength="1"
          className="flow-query-path stroke-indigo-400 dark:stroke-indigo-500"
        />
        {CANDIDATE_ROWS.map(({ y, path }, index) => (
          <path
            key={y}
            d={path}
            pathLength="1"
            className={
              index === matchIndex
                ? "flow-branch stroke-indigo-600 dark:stroke-indigo-400"
                : "flow-branch flow-rejected stroke-slate-400 dark:stroke-slate-500"
            }
          />
        ))}
      </g>

      <text
        x="85"
        y="32"
        textAnchor="middle"
        className="flow-query fill-slate-900 font-semibold dark:fill-slate-50"
      >
        {query}
      </text>

      <circle
        cx="255"
        cy="115"
        r="36"
        className="flow-ring fill-none stroke-indigo-500"
      />
      <circle
        cx="255"
        cy="115"
        r="36"
        strokeWidth="2"
        className="fill-white stroke-indigo-600 dark:fill-slate-900 dark:stroke-indigo-400"
      />
      {VECTOR_BARS.map(({ x, height }) => (
        <line
          key={x}
          x1={x}
          x2={x}
          y1={115 - height / 2}
          y2={115 + height / 2}
          strokeWidth="5"
          strokeLinecap="round"
          className="flow-bar stroke-indigo-600 dark:stroke-indigo-400"
        />
      ))}
      <text
        x="255"
        y="178"
        textAnchor="middle"
        className="fill-indigo-600 font-semibold dark:fill-indigo-400"
      >
        sens
      </text>

      <text
        y="-12"
        textAnchor="middle"
        style={{ offsetPath: `path("${QUERY_PATH}")` }}
        className="flow-traveler fill-indigo-600 font-semibold dark:fill-indigo-400"
      >
        {query}
      </text>

      {candidates.map((candidate, index) => (
        <g key={candidate} className="flow-candidate">
          <text
            x="356"
            y={CANDIDATE_ROWS[index].y + 7}
            className={
              index === matchIndex
                ? "flow-match fill-indigo-600 font-semibold dark:fill-indigo-400"
                : "flow-rejected fill-slate-500 dark:fill-slate-400"
            }
          >
            {candidate}
          </text>
        </g>
      ))}
    </svg>
  );
}
