import { Card, CardContent } from "@/components/ui/card";
import { Code, Database, Globe, Smartphone } from "lucide-react";
import ScrollVelocity from "./ScrollingText";

const skills = [
  {
    category: "Frontend",
    icon: Globe,
    technologies: ["React", "JavaScript", "HTML", "CSS", "Tailwind CSS", "Bootstrap"]
  },
  {
    category: "Backend",
    icon: Database,
    technologies: ["Node.js", "Express.js", "MySQL", "MongoDB", "Firebase"]
  },
  {
    category: "DevOps",
    icon: Code,
    technologies: ["Docker", "AWS", "CI/CD", "Git"]
  },
  {
    category: "Mobile & Other",
    icon: Smartphone,
    technologies: ["React Native", "Figma", "Photoshop", "Framer", "Framer Motion"]
  }
];

export function About() {
  return (
    <section id="about" className="section-padding bg-surface">
      <div className="mx-auto px-4 mb-10">
      <ScrollVelocity
        texts={['Avi Sharma?']}
        velocity={50}
        className="custom-scroll-text "
      />
      </div>
      <div className="container-wide mx-auto px-4">
        <div className="split-container">
          {/* Left side - About content */}
          <div className="space-y-8 animate-slide-in-left">
            <div className="space-y-6">
              <h2 className="heading-lg">About Me</h2>
              <p className="text-text-secondary text-lg leading-relaxed">
                I'm a passionate full-stack developer with 3+ years of experience building
                scalable web applications. I love turning complex problems into simple,
                beautiful and intuitive solutions.
              </p>
            </div>

            <Card className="card-minimal">
              <CardContent className="p-8">
                <h3 className="heading-md mb-4">My Journey</h3>
                <p className="text-text-secondary leading-relaxed mb-4">
                Started my journey as a Computer Science student with a passion for 
                building innovative digital solutions. Over time, I’ve developed 
                multiple projects and successfully built a real-world live e-commerce 
                website for a startup.
                </p>
                <p className="text-text-secondary leading-relaxed">
                  When I'm not coding, you'll find me exploring new technologies,
                  contributing to open source projects, or sharing knowledge with
                  the developer community.
                </p>
              </CardContent>
            </Card>
          </div>

          {/* Right side - Skills */}
          <div className="animate-slide-in-right">
            <div className="space-y-6">
              <h3 className="heading-md">Skills & Technologies</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {skills.map((skill, index) => (
                  <Card
                    key={skill.category}
                    className="card-minimal hover-lift-minimal group"
                    style={{
                      animationDelay: `${index * 100}ms`,
                      animation: 'fade-up-minimal 0.6s ease-out forwards'
                    }}
                  >
                    <CardContent className="p-6">
                      <div className="flex items-center gap-3 mb-4">
                        <div className="p-2 bg-primary/10 rounded-xl group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                          <skill.icon className="h-5 w-5" />
                        </div>
                        <h4 className="text-lg font-jakarta font-semibold">
                          {skill.category}
                        </h4>
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {skill.technologies.map((tech) => (
                          <span
                            key={tech}
                            className="px-3 py-1 bg-muted text-text-secondary text-sm rounded-full"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
