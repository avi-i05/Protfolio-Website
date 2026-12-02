import { useRef, useState } from "react";
import {
  SiAmazonwebservices,
  SiCplusplus,
  SiDocker,
  SiExpress,
  SiFigma,
  SiGit,
  SiGithub,
  SiGraphql,
  SiJenkins,
  SiKubernetes,
  SiMongodb,
  SiNodedotjs,
  SiPostgresql,
  SiReact,
  SiTailwindcss,
  SiTypescript,
} from "react-icons/si";

const technologyRows = [
  [
    { name: "React", icon: SiReact, color: "#61DAFB" },
    { name: "TypeScript", icon: SiTypescript, color: "#3178C6" },
    { name: "Tailwind CSS", icon: SiTailwindcss, color: "#38BDF8" },
    { name: "Node.js", icon: SiNodedotjs, color: "#339933" },
  ],
  [
    { name: "Express.js", icon: SiExpress, color: "#9CA3AF" },
    { name: "GraphQL", icon: SiGraphql, color: "#E10098" },
    { name: "C++", icon: SiCplusplus, color: "#00599C" },
    { name: "Kubernetes", icon: SiKubernetes, color: "#326CE5" },
    { name: "Jenkins", icon: SiJenkins, color: "#D24939" },
  ],
  [
    { name: "MongoDB", icon: SiMongodb, color: "#47A248" },
    { name: "PostgreSQL", icon: SiPostgresql, color: "#4169E1" },
    { name: "AWS", icon: SiAmazonwebservices, color: "#FF9900" },
    { name: "Docker", icon: SiDocker, color: "#2496ED" },
  ],
  [
    { name: "React Native", icon: SiReact, color: "#61DAFB" },
    { name: "Git", icon: SiGit, color: "#F05032" },
    { name: "GitHub", icon: SiGithub, color: "#F0F0F0" },
    { name: "Figma", icon: SiFigma, color: "#F24E1E" },
  ],
];

const rowOffsets = [
  "lg:-translate-x-5",
  "lg:translate-x-5",
  "lg:-translate-x-1",
  "lg:translate-x-8",
];

export function Skills() {
  const [pressedTechnology, setPressedTechnology] = useState(null);
  const [selectedTechnology, setSelectedTechnology] = useState(null);
  const pressStartedAt = useRef(0);
  const pressResetTimer = useRef(null);

  const pressKey = (name) => {
    window.clearTimeout(pressResetTimer.current);
    pressStartedAt.current = performance.now();
    setPressedTechnology(name);
  };

  const releaseKey = (name) => {
    window.clearTimeout(pressResetTimer.current);
    const visiblePressRemaining = Math.max(
      0,
      130 - (performance.now() - pressStartedAt.current),
    );

    if (visiblePressRemaining === 0) {
      setPressedTechnology((current) => current === name ? null : current);
      return;
    }

    pressResetTimer.current = window.setTimeout(() => {
      setPressedTechnology((current) => current === name ? null : current);
    }, visiblePressRemaining);
  };

  return (
    <section id="skills" className="skills-section section-padding">
      <div className="skills-section__content container mx-auto grid grid-cols-1 items-center gap-10 px-4 lg:grid-cols-2 lg:gap-12">
        <header className="mx-auto max-w-2xl text-center lg:mx-0 lg:text-left">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-primary">
            Technology stack
          </p>
          <h2 className="heading-lg mb-4 text-text-primary">Skills &amp; Expertise</h2>
          <p className="text-lg text-text-secondary">
            Technologies I use across frontend, backend, data, and mobile
            development.
          </p>
        </header>

        <div className="mx-auto flex w-full max-w-5xl flex-col items-center gap-2 sm:gap-3 lg:items-start">
          {technologyRows.map((row, rowIndex) => (
            <ul
              key={rowIndex}
              aria-label={`Technology stack row ${rowIndex + 1}`}
              className={`flex max-w-full flex-wrap justify-center gap-x-1 gap-y-1 sm:gap-x-2 sm:gap-y-2 lg:gap-y-2 ${rowOffsets[rowIndex]}`}
            >
              {row.map(({ name, icon: TechnologyIcon, color }) => (
                <li key={name} className="relative h-[5.25rem] w-16 shrink-0 sm:h-24 sm:w-20">
                  <button
                    type="button"
                    aria-label={name}
                    aria-pressed={selectedTechnology === name}
                    onClick={() =>
                      setSelectedTechnology((current) =>
                        current === name ? null : name,
                      )
                    }
                    onPointerDown={(event) => {
                      pressKey(name);
                      event.currentTarget.setPointerCapture(event.pointerId);
                    }}
                    onPointerUp={() => releaseKey(name)}
                    onPointerCancel={() => setPressedTechnology(null)}
                    onLostPointerCapture={() => releaseKey(name)}
                    onKeyDown={(event) => {
                      if (event.key === "Enter" || event.key === " ") {
                        event.preventDefault();
                        pressKey(name);
                      }
                    }}
                    onKeyUp={(event) => {
                      if (event.key === "Enter" || event.key === " ") {
                        releaseKey(name);
                      }
                    }}
                    onBlur={() => setPressedTechnology(null)}
                    className={`skill-keycap relative block h-16 w-16 rounded-xl p-0 sm:h-20 sm:w-20 ${
                      [
                        pressedTechnology === name ? "is-pressed" : "",
                        selectedTechnology === name ? "is-selected" : "",
                      ].join(" ")
                    }`}
                  >
                    <div
                      aria-hidden="true"
                      className="skill-keycap-wall absolute inset-x-1 bottom-0 top-2 rounded-xl"
                    />
                    <div
                      aria-hidden="true"
                      className="skill-keycap-top absolute left-1 top-0 z-10 grid h-14 w-14 place-items-center rounded-xl sm:left-2 sm:h-16 sm:w-16"
                    >
                      <TechnologyIcon
                        aria-hidden="true"
                        className="h-5 w-5 sm:h-6 sm:w-6"
                        style={{ color }}
                      />
                    </div>
                  </button>
                  {(pressedTechnology === name ||
                    (pressedTechnology === null && selectedTechnology === name)) && (
                    <span
                      aria-hidden="true"
                      className="skill-keycap-label absolute left-1/2 top-16 z-20 -translate-x-1/2 whitespace-nowrap rounded-md border border-primary/30 bg-background/90 px-2 py-0.5 text-xs font-medium text-text-primary shadow-sm sm:top-20"
                    >
                      {name}
                    </span>
                  )}
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
    </section>
  );
}
