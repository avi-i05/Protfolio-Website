import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { GraduationCap, Calendar } from "lucide-react";

const education = [
  {
    degree: "Master of Science in Computer Science",
    institution: "Stanford University",
    location: "Stanford, CA",
    year: "2018 - 2020",
    achievements: ["Magna Cum Laude", "GPA: 3.8/4.0", "AI Research"],
    type: "Master's"
  },
  {
    degree: "Bachelor of Science in Software Engineering",
    institution: "University of California, Berkeley",
    location: "Berkeley, CA", 
    year: "2014 - 2018",
    achievements: ["Dean's List", "CS Society President", "Hackathon Winner"],
    type: "Bachelor's"
  }
];

const certifications = [
  "AWS Solutions Architect",
  "Google Cloud Developer", 
  "MongoDB Certified",
  "Scrum Master"
];

export function Education() {
  return (
    <section id="education" className="section-padding">
      <div className="container-narrow mx-auto px-4">
        <div className="text-center mb-16 animate-fade-up-minimal">
          <h2 className="heading-lg mb-6">Education</h2>
          <p className="text-text-secondary text-lg max-w-2xl mx-auto">
            My academic journey and professional certifications that shaped my expertise.
          </p>
        </div>

        <div className="space-y-12">
          {/* Education Timeline */}
          <div className="space-y-8">
            {education.map((edu, index) => (
              <Card 
                key={edu.degree} 
                className="card-minimal hover-lift-minimal"
                style={{ 
                  animationDelay: `${index * 200}ms`,
                  animation: 'fade-up-minimal 0.6s ease-out forwards'
                }}
              >
                <CardHeader>
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                    <div className="flex items-start gap-4">
                      <div className="p-3 bg-primary/10 rounded-xl">
                        <GraduationCap className="h-6 w-6 text-primary" />
                      </div>
                      <div>
                        <CardTitle className="text-text-primary font-jakarta text-xl">
                          {edu.degree}
                        </CardTitle>
                        <p className="text-primary font-medium text-lg mt-1">
                          {edu.institution}
                        </p>
                        <p className="text-text-secondary text-sm">{edu.location}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 text-text-secondary">
                      <Calendar className="h-4 w-4" />
                      <span className="text-sm font-medium">{edu.year}</span>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-wrap gap-2">
                    {edu.achievements.map((achievement) => (
                      <Badge 
                        key={achievement} 
                        variant="secondary" 
                        className="text-xs bg-muted"
                      >
                        {achievement}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Certifications */}
          <Card className="card-elevated animate-scale-minimal">
            <CardHeader className="text-center">
              <CardTitle className="heading-md">Professional Certifications</CardTitle>
            </CardHeader>
            <CardContent className="p-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {certifications.map((cert, index) => (
                  <div
                    key={cert}
                    className="flex items-center gap-3 p-4 bg-surface rounded-xl hover-lift-minimal"
                    style={{ 
                      animationDelay: `${index * 100 + 400}ms`,
                      animation: 'slide-in-left 0.5s ease-out forwards'
                    }}
                  >
                    <div className="w-2 h-2 bg-primary rounded-full" />
                    <span className="text-text-primary font-medium">{cert}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
