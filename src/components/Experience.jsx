import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Briefcase, Calendar, MapPin } from "lucide-react";

const experiences = [
  {
    title: "Senior Full Stack Developer",
    company: "TechCorp Solutions",
    location: "San Francisco, CA",
    period: "2022 - Present",
    description: "Leading development of enterprise applications serving 100K+ users.",
    responsibilities: [
      "Architected microservices reducing response time by 40%",
      "Led team of 5 developers using Agile methodologies",
      "Implemented CI/CD pipeline improving deployment by 300%",
      "Mentored junior developers and conducted code reviews"
    ],
    technologies: ["React", "Node.js", "AWS", "PostgreSQL", "Docker"]
  },
  {
    title: "Full Stack Developer",
    company: "StartupXYZ",
    location: "Remote",
    period: "2020 - 2022",
    description: "Built MVP and scaled platform from 0 to 50K active users.",
    responsibilities: [
      "Developed full-stack application using React and Python",
      "Integrated payment systems and third-party APIs",
      "Optimized database queries improving performance by 60%",
      "Collaborated with design team for pixel-perfect UIs"
    ],
    technologies: ["React", "Python", "MongoDB", "Redis", "Stripe"]
  },
  {
    title: "Frontend Developer",
    company: "Digital Agency Inc",
    location: "New York, NY",
    period: "2018 - 2020",
    description: "Created responsive web applications for diverse client portfolio.",
    responsibilities: [
      "Developed 20+ responsive websites and applications",
      "Collaborated with UX/UI designers and backend developers",
      "Implemented modern JavaScript frameworks and libraries",
      "Ensured cross-browser compatibility and accessibility"
    ],
    technologies: ["JavaScript", "Vue.js", "SASS", "WordPress", "Git"]
  }
];

export function Experience() {
  return (
    <section id="experience" className="section-padding bg-surface">
      <div className="container-narrow mx-auto px-4">
        <div className="text-center mb-16 animate-fade-up-minimal">
          <h2 className="heading-lg mb-6">Work Experience</h2>
          <p className="text-text-secondary text-lg max-w-2xl mx-auto">
            My professional journey and the impact I've made at various organizations.
          </p>
        </div>

        <div className="space-y-8">
          {experiences.map((exp, index) => (
            <Card 
              key={exp.title} 
              className="card-minimal hover-lift-minimal"
              style={{ 
                animationDelay: `${index * 200}ms`,
                animation: 'fade-up-minimal 0.6s ease-out forwards'
              }}
            >
              <CardHeader>
                <div className="flex flex-col gap-4">
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                    <div className="flex items-start gap-4">
                      <div className="p-3 bg-primary/10 rounded-xl">
                        <Briefcase className="h-6 w-6 text-primary" />
                      </div>
                      <div>
                        <CardTitle className="text-text-primary font-jakarta text-xl">
                          {exp.title}
                        </CardTitle>
                        <p className="text-primary font-medium text-lg mt-1">
                          {exp.company}
                        </p>
                        <div className="flex flex-col sm:flex-row sm:items-center gap-2 mt-2 text-text-secondary text-sm">
                          <div className="flex items-center gap-1">
                            <MapPin className="h-4 w-4" />
                            <span>{exp.location}</span>
                          </div>
                          <div className="flex items-center gap-1">
                            <Calendar className="h-4 w-4" />
                            <span>{exp.period}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <p className="text-text-secondary leading-relaxed">{exp.description}</p>
                </div>
              </CardHeader>
              
              <CardContent className="space-y-6">
                <div>
                  <h4 className="text-text-primary font-semibold mb-3">Key Achievements:</h4>
                  <ul className="space-y-2">
                    {exp.responsibilities.map((responsibility, idx) => (
                      <li key={idx} className="flex items-start gap-3 text-text-secondary">
                        <div className="w-1.5 h-1.5 bg-primary rounded-full mt-2 flex-shrink-0" />
                        <span>{responsibility}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                
                <div>
                  <h4 className="text-text-primary font-semibold mb-3">Technologies:</h4>
                  <div className="flex flex-wrap gap-2">
                    {exp.technologies.map((tech) => (
                      <Badge key={tech} variant="secondary" className="text-xs bg-muted">
                        {tech}
                      </Badge>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
