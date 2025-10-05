import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useEffect, useRef, useState } from "react";
import { Code, Database, Cloud, Smartphone, Server, Palette, Globe, Zap } from "lucide-react";

const skillCategories = [
  {
    title: "Frontend Development",
    icon: <Code className="w-6 h-6" />,
    color: "from-blue-500 to-cyan-500",
    skills: [
      { name: "React/Next.js", level: 95, years: "4+" },
      { name: "TypeScript", level: 90, years: "3+" },
      { name: "Tailwind CSS", level: 85, years: "2+" },
      { name: "Vue.js", level: 75, years: "2+" }
    ]
  },
  {
    title: "Backend Development", 
    icon: <Server className="w-6 h-6" />,
    color: "from-green-500 to-emerald-500",
    skills: [
      { name: "Node.js", level: 90, years: "3+" },
      { name: "Python", level: 85, years: "3+" },
      { name: "Express.js", level: 80, years: "2+" },
      { name: "GraphQL", level: 75, years: "2+" }
    ]
  },
  {
    title: "Database & Cloud",
    icon: <Database className="w-6 h-6" />,
    color: "from-purple-500 to-pink-500", 
    skills: [
      { name: "PostgreSQL", level: 85, years: "3+" },
      { name: "MongoDB", level: 80, years: "2+" },
      { name: "AWS", level: 75, years: "2+" },
      { name: "Docker", level: 70, years: "1+" }
    ]
  },
  {
    title: "Mobile & Others",
    icon: <Smartphone className="w-6 h-6" />,
    color: "from-orange-500 to-red-500",
    skills: [
      { name: "React Native", level: 80, years: "2+" },
      { name: "Flutter", level: 70, years: "1+" },
      { name: "Git/GitHub", level: 95, years: "4+" },
      { name: "Figma", level: 75, years: "2+" }
    ]
  }
];

const achievements = [
  { number: "50+", label: "Projects Completed" },
  { number: "4+", label: "Years Experience" },
  { number: "15+", label: "Technologies Mastered" },
  { number: "100%", label: "Client Satisfaction" }
];

export function Skills() {
  const [isVisible, setIsVisible] = useState(false);
  const [hoveredCategory, setHoveredCategory] = useState(null);
  const skillsRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            setIsVisible(true);
          }
        });
      },
      { threshold: 0.1 }
    );

    if (skillsRef.current) {
      observer.observe(skillsRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section id="skills" className="section-padding bg-surface">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 animate-fade-up-minimal">
          <h2 className="heading-lg mb-6">Skills & Expertise</h2>
          <p className="text-text-secondary text-lg max-w-2xl mx-auto">
            Comprehensive technical expertise across modern development stack with proven track record.
          </p>
        </div>

        {/* Achievements Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16">
          {achievements.map((achievement, index) => (
            <div
              key={achievement.label}
              className="text-center p-6 rounded-xl bg-card border border-border hover:border-primary/50 transition-all duration-300"
              style={{
                animationDelay: `${index * 100}ms`,
                animation: isVisible ? 'fade-in 0.6s ease-out forwards' : 'none'
              }}
            >
              <div className="text-3xl md:text-4xl font-bold text-primary mb-2">
                {achievement.number}
              </div>
              <div className="text-text-secondary text-sm">
                {achievement.label}
              </div>
            </div>
          ))}
        </div>

        {/* Skills Categories */}
        <div id="skills-section" className="grid md:grid-cols-2 gap-8">
          {skillCategories.map((category, categoryIndex) => (
            <Card 
              key={category.title}
              className={`card-elevated transition-all duration-500 hover:scale-105 ${
                hoveredCategory === categoryIndex ? 'ring-2 ring-primary/20' : ''
              }`}
              onMouseEnter={() => setHoveredCategory(categoryIndex)}
              onMouseLeave={() => setHoveredCategory(null)}
              style={{
                animationDelay: `${categoryIndex * 200}ms`,
                animation: isVisible ? 'slide-in-left 0.8s ease-out forwards' : 'none'
              }}
            >
              <CardHeader className="pb-4">
                <CardTitle className="flex items-center gap-3">
                  <div className={`p-2 rounded-lg bg-gradient-to-r ${category.color} text-white`}>
                    {category.icon}
                  </div>
                  <span className="heading-sm">{category.title}</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {category.skills.map((skill, skillIndex) => (
                  <div key={skill.name} className="space-y-2">
                    <div className="flex justify-between items-center">
                      <span className="text-text-primary font-medium">
                        {skill.name}
                      </span>
                      <div className="flex items-center gap-2">
                                <Badge variant="secondary" className="text-xs">
                          {skill.years}
                        </Badge>
                        <span className="text-text-secondary text-sm font-mono">
                          {skill.level}%
                        </span>
                      </div>
                    </div>
                    <div className="progress-minimal">
                      <div
                        className="progress-fill"
                        style={{
                          width: isVisible ? `${skill.level}%` : '0%',
                          transition: `width 1s ease-out ${(categoryIndex * 4 + skillIndex) * 50}ms`,
                        }}
                      />
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Additional Info */}
        <div className="mt-16 text-center">
          <Card className="card-elevated max-w-4xl mx-auto">
            <CardContent className="p-8">
              <div className="flex items-center justify-center gap-2 mb-4">
                <Zap className="w-5 h-5 text-primary" />
                <h3 className="heading-sm">Always Learning</h3>
              </div>
              <p className="text-text-secondary max-w-2xl mx-auto">
                Continuously expanding my skillset with emerging technologies and best practices. 
                Currently exploring AI/ML integration, Web3 development, and advanced cloud architectures.
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
