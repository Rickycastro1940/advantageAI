"use client";

import { useState } from "react";
import styles from "@/app/home.module.css";

type Place = {
  id: string;
  name: string;
  county: "Broward" | "Miami-Dade" | "Both counties";
  note: string;
  /** Position inside the map viewBox (440 × 600). */
  x: number;
  y: number;
  labelSide?: "left";
};

const VIEW = { w: 440, h: 600 };

const places: Place[] = [
  {
    id: "i-95",
    name: "I-95",
    county: "Both counties",
    note: "The main north-south highway through Broward and Miami-Dade. A billboard line has to be readable at speed.",
    x: 150,
    y: 96,
    labelSide: "left",
  },
  {
    id: "turnpike",
    name: "Florida's Turnpike",
    county: "Both counties",
    note: "The Turnpike through Broward and Miami-Dade, west of I-95. A billboard corridor for a short line people read at speed.",
    x: 112,
    y: 360,
    labelSide: "left",
  },
  {
    id: "i-595",
    name: "I-595",
    county: "Broward",
    note: "The east-west highway in Broward, from the west out toward the airport, Port Everglades, and the beach.",
    x: 118,
    y: 188,
    labelSide: "left",
  },
  {
    id: "us-1",
    name: "US-1",
    county: "Both counties",
    note: "The slower coastal highway, running parallel to I-95 through both counties.",
    x: 228,
    y: 86,
  },
  {
    id: "fort-lauderdale",
    name: "Fort Lauderdale",
    county: "Broward",
    note: "Downtown and the streets around it. A fit when the launch or the conference is in the city.",
    x: 188,
    y: 128,
  },
  {
    id: "las-olas",
    name: "Las Olas",
    county: "Broward",
    note: "The walk between downtown Fort Lauderdale and the beach, with people on foot.",
    x: 236,
    y: 156,
  },
  {
    id: "fll-beach",
    name: "Fort Lauderdale Beach",
    county: "Broward",
    note: "A1A along the beach. Traffic is slower, so a short line can be read.",
    x: 336,
    y: 112,
    labelSide: "left",
  },
  {
    id: "hollywood",
    name: "Hollywood",
    county: "Broward",
    note: "Hollywood Beach, on the Broward side of the county line.",
    x: 214,
    y: 220,
  },
  {
    id: "aventura",
    name: "Aventura",
    county: "Miami-Dade",
    note: "North Miami-Dade, where drivers come south off I-95 from Broward.",
    x: 230,
    y: 286,
  },
  {
    id: "design-district",
    name: "Design District",
    county: "Miami-Dade",
    note: "A compact district just north of Wynwood, seen mostly on foot.",
    x: 178,
    y: 324,
  },
  {
    id: "wynwood",
    name: "Wynwood",
    county: "Miami-Dade",
    note: "Walkable blocks. A wall or a bench fits better than a highway board.",
    x: 168,
    y: 356,
  },
  {
    id: "downtown",
    name: "Downtown Miami",
    county: "Miami-Dade",
    note: "The center of the city, including streets near arenas and pickup areas.",
    x: 224,
    y: 388,
  },
  {
    id: "brickell",
    name: "Brickell",
    county: "Miami-Dade",
    note: "Offices and residences, and the roads that feed them.",
    x: 232,
    y: 430,
  },
  {
    id: "south-beach",
    name: "South Beach",
    county: "Miami-Dade",
    note: "The beach, reached by the causeways from the mainland.",
    x: 348,
    y: 404,
    labelSide: "left",
  },
  {
    id: "coconut-grove",
    name: "Coconut Grove",
    county: "Miami-Dade",
    note: "A neighborhood center south of Brickell.",
    x: 176,
    y: 478,
  },
  {
    id: "coral-gables",
    name: "Coral Gables",
    county: "Miami-Dade",
    note: "Miracle Mile and the streets around it, west of the coast.",
    x: 140,
    y: 496,
    labelSide: "left",
  },
];

const face = "Sora Variable, sans-serif";

function Groups({
  active,
  onSelect,
}: {
  active: string;
  onSelect: (id: string) => void;
}) {
  const groups = ["Broward", "Miami-Dade", "Both counties"] as const;
  return (
    <>
      {groups.map((county) => (
        <div key={county}>
          <p className={styles.countyLabel} id={`county-${county.replace(/\s/g, "-").toLowerCase()}`}>
            {county}
          </p>
          <ul className={styles.chipList} aria-labelledby={`county-${county.replace(/\s/g, "-").toLowerCase()}`}>
            {places.filter((place) => place.county === county).map((place) => (
              <li key={place.id}>
                <button
                  type="button"
                  className={styles.chipBtn}
                  aria-pressed={active === place.id}
                  onClick={() => onSelect(place.id)}
                >
                  {place.name}
                </button>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </>
  );
}

export function OutdoorCoverage() {
  const [active, setActive] = useState("fort-lauderdale");
  const place = places.find((item) => item.id === active) ?? places[0];
  const road = (id: string) => (active === id ? "#cfe960" : "rgba(207, 233, 96, 0.72)");
  const roadWidth = (id: string) => (active === id ? 4 : 2);

  return (
    <div className={styles.coverage}>
      <figure className={styles.coverageFigure}>
        <div className={styles.mapFrame}>
          <svg className={styles.coverageMap} viewBox={`0 0 ${VIEW.w} ${VIEW.h}`} aria-hidden="true" focusable="false">
            <rect width={VIEW.w} height={VIEW.h} rx="18" fill="#07140f" />
            <path d="M14 40h72c4 100-2 200-10 300 8 80 12 140 6 210H14Z" fill="#0c1c14" />
            <text x="24" y="560" fill="#8fa596" fontFamily={face} fontSize="12">Everglades</text>
            <text x="424" y="34" textAnchor="end" fill="#8fa596" fontFamily={face} fontSize="12">Atlantic</text>

            <path
              d="M100 44h150c18 16 28 48 26 84l6 48c4 28-10 52-22 70H108l-10-78 2-90z"
              fill="#163628"
              stroke="#cfe960"
              strokeOpacity="0.5"
            />
            <path
              d="M98 246h162c14 36 18 78 6 124l-16 70c-16 40-40 72-70 96l-48 10-16-70-8-110 10-80z"
              fill="#10281c"
              stroke="#cfe960"
              strokeOpacity="0.5"
            />
            <path d="M98 246h162" stroke="#cfe960" strokeDasharray="4 5" />
            <text x="168" y="64" fill="#cfe960" fontFamily={face} fontSize="11" fontWeight="700" letterSpacing="1.4">BROWARD</text>
            <text x="112" y="268" fill="#cfe960" fontFamily={face} fontSize="11" fontWeight="700" letterSpacing="1.4">MIAMI-DADE</text>

            <path
              d="M308 70c20-8 42 8 44 36 2 34-8 62-14 78-12 10-30 4-36-12-8-24-4-74 6-102z"
              fill="#163628"
              stroke="#cfe960"
              strokeOpacity="0.5"
            />
            <path
              d="M318 300c22-6 40 18 38 52-2 40-10 78-18 108-12 18-34 12-42-8-6-30 0-100 22-152z"
              fill="#10281c"
              stroke="#cfe960"
              strokeOpacity="0.5"
            />

            <path d="M112 58v470" stroke={road("turnpike")} strokeWidth={roadWidth("turnpike")} strokeDasharray="2 7" fill="none" />
            <path d="M150 58v460" stroke={road("i-95")} strokeWidth={roadWidth("i-95")} strokeDasharray="6 5" fill="none" />
            <path d="M112 168H300" stroke={road("i-595")} strokeWidth={roadWidth("i-595")} fill="none" />
            <path d="M210 58c8 70 14 150 8 240-4 70-8 130-18 190" stroke={road("us-1")} strokeWidth={roadWidth("us-1")} fill="none" />
            <path d="M220 404h110" stroke="#cfe960" strokeOpacity="0.55" fill="none" />
            <text x="40" y="210" textAnchor="middle" fill="#cfe960" fontFamily={face} fontSize="11" fontWeight="700" transform="rotate(-90 40 210)">Turnpike</text>
            <text x="108" y="90" fill="#cfe960" fontFamily={face} fontSize="11" fontWeight="700">I-95</text>
            <text x="112" y="160" fill="#cfe960" fontFamily={face} fontSize="11" fontWeight="700">I-595</text>
            <text x="236" y="78" fill="#cfe960" fontFamily={face} fontSize="11" fontWeight="700">US-1</text>
            <text x="332" y="68" fill="#cfe960" fontFamily={face} fontSize="11" fontWeight="700">A1A</text>
            <text x="292" y="246" fill="#8fa596" fontFamily={face} fontSize="11">Biscayne Bay</text>
          </svg>

          {places.map((item) => (
            <button
              key={item.id}
              type="button"
              className={active === item.id ? `${styles.pin} ${styles.pinOn}` : styles.pin}
              style={{ left: `${(item.x / VIEW.w) * 100}%`, top: `${(item.y / VIEW.h) * 100}%` }}
              aria-pressed={active === item.id}
              aria-label={`${item.name}, ${item.county}`}
              onClick={() => setActive(item.id)}
            />
          ))}
          <span
            className={place.labelSide === "left" ? `${styles.pinLabel} ${styles.pinLabelLeft}` : styles.pinLabel}
            style={{ left: `${(place.x / VIEW.w) * 100}%`, top: `${(place.y / VIEW.h) * 100}%` }}
            aria-hidden="true"
          >
            {place.name}
          </span>
        </div>
        <figcaption>Stylized coast. Not to scale.</figcaption>
      </figure>

      <div className={styles.coveragePanel}>
        <div className={styles.placeDetail} aria-live="polite">
          <p className={styles.placeCounty}>{place.county}</p>
          <h4>{place.name}</h4>
          <p>{place.note}</p>
        </div>
        <Groups active={active} onSelect={setActive} />
      </div>
    </div>
  );
}
