import { useEffect, useRef, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { GraduationCap, Briefcase, Calendar, MapPin } from "lucide-react";
import { useReducedMotion } from "motion/react";


const education = [
  {
    degree: "Schooling",
    institution: "Vatsalya Public School",
    location: "Mathura, Uttar Pradesh",
    year: "2020 - 2021",
    achievements: [],
    type: "education"
  },
  {
    degree: "Bachelor of Science in Computer Science and Engineering",
    institution: "Invertis University",
    location: "Bareilly, Uttar Pradesh", 
    year: "2022 - Present",
    achievements: ["Led a project with a four-member team"],
    type: "education"
  }
];

const experiences = [
  {
    title: "Web Developer Intern",
    company: "Zidio Development",
    location: "Bangalore, Karnataka",
    period: "2025 - 2025",
    description: "Completed a 2+ month remote internship as a web developer.",
    responsibilities: [
      "Developed 2 real-world projects",
      "Worked on end-to-end development of a web application",
      "Led 2 projects with a 6-member team"
    ],
    technologies: ["React", "Node.js", "AWS", "PostgreSQL", "Docker"],
    type: "experience"
  },
  {
    title: "Full Stack Developer Intern",
    company: "EduSkills Foundation",
    location: "Bhubaneswar, Odisha",
    period: "2025 - 2025",
    description: "Remote internship as a full-stack developer.",
    responsibilities: [
      "Worked on end-to-end development of a web application",
      "Responsible for responsive design and user experience",
    ],
    technologies: ["HTML", "CSS", "JavaScript", "React"],
    type: "experience"
  }
];

// Combine and sort by year (most recent first)
const timelineItems = [...education, ...experiences].sort((a, b) => {
  const yearA = parseInt((a.type === 'education' ? a.year : a.period).split(' - ')[0]);
  const yearB = parseInt((b.type === 'education' ? b.year : b.period).split(' - ')[0]);
  return yearB - yearA;
});

const desktopPositions = [
  "lg:col-start-1 lg:row-start-1",
  "lg:col-start-2 lg:row-start-2",
  "lg:col-start-1 lg:row-start-3",
  "lg:col-start-2 lg:row-start-4",
];

const desktopSpringPath =
  "M 420 200 C 420 360 580 400 580 680 C 580 840 420 1000 420 1160 C 420 1320 580 1480 580 1640";

export function Timeline() {
  const [visibleItems, setVisibleItems] = useState(new Set());
  const [scrollProgress, setScrollProgress] = useState(0);
  const timelineRef = useRef(null);
  const itemRefs = useRef([]);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (reduceMotion) {
      setVisibleItems(new Set(timelineItems.map((_, index) => index)));
      setScrollProgress(1);
      return undefined;
    }

    const handleScroll = () => {
      if (!timelineRef.current) return;

      const timelineElement = timelineRef.current;
      const timelineRect = timelineElement.getBoundingClientRect();
      const windowHeight = window.innerHeight;
      
      // Calculate scroll progress for the timeline
      const timelineStart = timelineRect.top;
      const timelineHeight = timelineRect.height;
      const progress = Math.max(0, Math.min(1, (windowHeight - timelineStart) / (windowHeight + timelineHeight)));
      setScrollProgress(progress);

      // Check visibility of each item
      const newVisibleItems = new Set();
      itemRefs.current.forEach((ref, index) => {
        if (ref) {
          const rect = ref.getBoundingClientRect();
          const isVisible = rect.top < windowHeight * 0.8 && rect.bottom > windowHeight * 0.2;
          if (isVisible) {
            newVisibleItems.add(index);
          }
        }
      });
      setVisibleItems(newVisibleItems);
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll(); // Initial check
    
    return () => window.removeEventListener('scroll', handleScroll);
  }, [reduceMotion]);

  return (
    <section id="journey" className="section-padding bg-gradient-to-b from-background to-surface">
      <div className="container-narrow mx-auto px-4 lg:max-w-6xl">
        <div className="text-center mb-16">
          <h2 className="heading-lg mb-6">My Journey</h2>
          <p className="text-text-secondary text-lg max-w-2xl mx-auto">
            A timeline of my educational background and professional experience.
          </p>
        </div>

        <div ref={timelineRef} className="relative">
          <svg
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 hidden h-full w-full lg:block"
            viewBox="0 0 1000 1800"
            preserveAspectRatio="none"
          >
            <path
              d={desktopSpringPath}
              fill="none"
              stroke="hsl(var(--primary) / 0.16)"
              strokeWidth="1.5"
              strokeLinecap="round"
            />
            <path
              d={desktopSpringPath}
              pathLength="1"
              fill="none"
              stroke="hsl(var(--primary) / 0.46)"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeDasharray="1"
              strokeDashoffset={reduceMotion ? 0 : 1 - scrollProgress}
              style={{ transition: "stroke-dashoffset 900ms ease-out" }}
            />
            {[
              [420, 200],
              [580, 680],
              [420, 1160],
              [580, 1640],
            ].map(([cx, cy]) => (
              <g key={`${cx}-${cy}`}>
                <circle
                  cx={cx}
                  cy={cy}
                  r="6"
                  fill="hsl(var(--background))"
                  stroke="hsl(var(--primary) / 0.46)"
                  strokeWidth="2"
                />
                <circle cx={cx} cy={cy} r="2.5" fill="hsl(var(--primary))" />
              </g>
            ))}
          </svg>

          {/* Animated Timeline Line */}
          <div className="absolute left-4 top-0 bottom-0 w-px bg-border md:left-1/2 md:-translate-x-px lg:hidden">
            {/* Progress Line with Shine Effect */}
            <div 
              className="absolute top-0 left-0 w-full bg-gradient-to-b from-primary via-primary to-transparent transition-all duration-900 ease-out"
              style={{ 
                height: `${scrollProgress * 100}%`,
                boxShadow: `0 0 20px hsl(var(--primary) / 0.5)`,
              }}
            />
            {/* Shine effect */}
            <div 
              className="absolute w-6 h-6 -left-3 bg-primary/20 rounded-full animate-pulse motion-reduce:animate-none"
              style={{ 
                top: `${Math.min(scrollProgress * 100, 95)}%`,
                boxShadow: `0 0 30px hsl(var(--primary) / 0.8)`,
                transition: "top 900ms ease-out",
              }}
            />
          </div>

          {/* Timeline Items */}
          <div className="space-y-12 lg:grid lg:auto-rows-[26rem] lg:grid-cols-2 lg:gap-x-44 lg:gap-y-16 lg:space-y-0">
            {timelineItems.map((item, index) => (
              <div
                key={item.type === "experience" ? item.company : item.institution}
                ref={(el) => (itemRefs.current[index] = el)}
                className={`relative flex flex-col items-start gap-8 transition-all duration-700 ease-out motion-reduce:transition-none lg:block lg:min-h-[26rem] ${
                  reduceMotion || visibleItems.has(index)
                    ? 'opacity-100 translate-y-0' 
                    : 'opacity-0 translate-y-12'
                } ${desktopPositions[index] || ""}`}
                style={{
                  transitionDelay: reduceMotion ? "0ms" : `${index * 150}ms`,
                }}
              >
                {/* Timeline Node */}
                <div className="absolute left-4 z-10 flex h-8 w-8 items-center justify-center rounded-full border-4 border-primary bg-background md:left-1/2 md:-translate-x-1/2 lg:hidden">
                  {item.type === 'education' ? (
                    <GraduationCap className="h-4 w-4 text-primary" />
                  ) : (
                    <Briefcase className="h-4 w-4 text-primary" />
                  )}
                </div>

                {/* Content Card - Alternating sides on desktop */}
                <div className={`ml-16 w-[calc(100%_-_4rem)] md:ml-0 md:w-5/12 lg:ml-0 lg:mr-0 lg:flex lg:h-full lg:w-full lg:items-center ${
                  index % 2 === 0
                    ? "md:mr-auto md:pr-8 lg:pr-0"
                    : "md:ml-auto md:pl-8 lg:pl-0"
                }`}>
                  <Card className="card-minimal hover-lift-minimal w-full lg:min-h-0">
                    <CardHeader>
                      <div className="flex flex-col gap-3">
                        <div className="flex items-center gap-2 text-text-secondary text-sm">
                          <Calendar className="h-4 w-4" />
                          <span className="font-medium">
                            {item.type === 'education' ? item.year : item.period}
                          </span>
                        </div>
                        
                        {item.type === 'education' ? (
                          <div>
                            <CardTitle className="text-text-primary font-jakarta text-lg mb-1">
                              {item.degree}
                            </CardTitle>
                            <p className="text-primary font-medium">{item.institution}</p>
                            <div className="flex items-center gap-1 text-text-secondary text-sm mt-1">
                              <MapPin className="h-3 w-3" />
                              <span>{item.location}</span>
                            </div>
                          </div>
                        ) : (
                          <div>
                            <CardTitle className="text-text-primary font-jakarta text-lg mb-1">
                              {item.title}
                            </CardTitle>
                            <p className="text-primary font-medium">{item.company}</p>
                            <div className="flex items-center gap-1 text-text-secondary text-sm mt-1">
                              <MapPin className="h-3 w-3" />
                              <span>{item.location}</span>
                            </div>
                          </div>
                        )}
                      </div>
                    </CardHeader>

                    <CardContent className="space-y-4">
                      {item.type === 'experience' && (
                        <p className="text-text-secondary text-sm leading-relaxed">
                          {item.description}
                        </p>
                      )}

                      {item.type === 'experience' && item.responsibilities && (
                        <div>
                          <h4 className="text-text-primary font-semibold mb-2 text-sm">
                            Key Achievements:
                          </h4>
                          <ul className="space-y-1">
                            {item.responsibilities.map((resp, idx) => (
                              <li key={idx} className="flex items-start gap-2 text-text-secondary text-sm">
                                <div className="w-1 h-1 bg-primary rounded-full mt-2 flex-shrink-0" />
                                <span>{resp}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}

                      <div className="flex flex-wrap gap-1">
                        {item.type === 'education' 
                          ? item.achievements.map((badge) => (
                              <span
                      key={badge}
                      className="rounded-md border border-primary/15 bg-primary/10 px-2.5 py-1 text-xs text-text-secondary"
                    >
                                {badge}
                              </span>
                            ))
                          : item.technologies.map((badge) => (
                              <span
                      key={badge}
                      className="rounded-md border border-primary/15 bg-primary/10 px-2.5 py-1 text-xs text-text-secondary"
                    >
                                {badge}
                              </span>
                            ))
                        }
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
