import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Download, Award, FileText, Star } from "lucide-react";

const highlights = [
  "Developed 20+ Web applications",
  "Led development teams of up to 6 developers",
  "Build Real world Live applications",
  "Expert in modern JavaScript frameworks",
  "Solved 250+ Programming problems on different platforms"
];

const achievements = [
  {
    title: "Performer Award",
    organization: "Zidio Development",
    year: "2025",
    description: "Recognized for exceptional performance and leadership"
  },
  {
    title: "Full Stack Development Course",
    organization: "Acmegrade",
    year: "2025",
    description: "Completed Full Stack Development Course"
  },
  {
    title: "College Hackathon",
    organization: "Invertis University",
    year: "2024",
    description: "Participated in college hackathon as a top performer"
  }
];

export function Resume() {
  return (
    <section id="resume" className="section-padding">
      <div className="container-wide mx-auto px-4">
        <div className="text-center mb-16 animate-fade-up-minimal">
          <h2 className="heading-lg mb-6">Resume & Achievements</h2>
          <p className="text-text-secondary text-lg max-w-2xl mx-auto">
            Download my complete resume or explore my key achievements and recognition.
          </p>
        </div>

        <div className="split-container">
          {/* Left side - Resume download and highlights */}
          <div className="space-y-8 animate-slide-in-left">
            <Card className="card-elevated text-center">
              <CardHeader>
                <div className="mx-auto w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mb-4">
                  <FileText className="h-8 w-8 text-primary" />
                </div>
                <CardTitle className="heading-md">Download Resume</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <p className="text-text-secondary">
                  Get the complete overview of my experience, skills, and education.
                </p>
                <Button 
                className="btn-minimal w-full"
                onClick={() => window.open('/Avi_Sharma_Resume.pdf', '_blank')}>
                  <Download className="mr-2 h-4 w-4" />
                  Download PDF
                </Button>
              </CardContent>
            </Card>

            <Card className="card-minimal">
              <CardHeader>
                <CardTitle className="text-text-primary font-jakarta flex items-center gap-2">
                  <Star className="h-5 w-5 text-primary" />
                  Key Highlights
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-4">
                  {highlights.map((highlight, index) => (
                    <li key={index} className="flex items-start gap-3 text-text-secondary">
                      <div className="w-1.5 h-1.5 bg-primary rounded-full mt-2 flex-shrink-0" />
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          </div>

          {/* Right side - Achievements */}
          <div className="animate-slide-in-right">
            <Card className="card-elevated">
              <CardHeader>
                <CardTitle className="text-text-primary font-jakarta flex items-center gap-2">
                  <Award className="h-5 w-5 text-primary" />
                  Awards & Recognition
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-8">
                {achievements.map((achievement, index) => (
                  <div 
                    key={index} 
                    className="border-l-2 border-primary/30 pl-6 relative"
                    style={{ 
                      animationDelay: `${index * 200}ms`,
                      animation: 'fade-up-minimal 0.6s ease-out forwards'
                    }}
                  >
                    <div className="absolute -left-2 top-0 w-3 h-3 bg-primary rounded-full" />
                    <div className="space-y-2">
                      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-2">
                        <h4 className="text-text-primary font-semibold text-lg">
                          {achievement.title}
                        </h4>
                        <span
                      key={achievement}
                      className="px-3 py-1 bg-muted text-text-secondary text-sm rounded-full"
                    >
                                {achievement.year}
                              </span>
                      </div>
                      <p className="text-primary font-medium">
                        {achievement.organization}
                      </p>
                      <p className="text-text-secondary">
                        {achievement.description}
                      </p>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}
