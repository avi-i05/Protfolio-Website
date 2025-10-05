import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ExternalLink, Github } from "lucide-react";
const projects = [
  {
    title: "AniGhar",
    description: "Full-stack e-commerce solution with payment integration, inventory management, and analytics dashboard.",
    video: "https://res.cloudinary.com/daspunqvs/video/upload/v1759671782/Screen_Recording_2025-10-05_191203_m4plbk.mp4",
    tech: ["React", "Node.js", "MongoDB", "TypeScript", "Razorpay"],
    github: "#",
    demo: "https://anighar.in"
  },
  {
    title: "Excel Analytics Platform",
    description: "Excel Analytics Platform with data visualization, reporting capabilities and AI insights.",
    video: "https://res.cloudinary.com/daspunqvs/video/upload/v1759672424/Screen_Recording_2025-10-05_192320_pcglqb.mp4",
    tech: ["React", "Express.js", "MongoDB", "Node.js", "Chart.js"],
    github: "#",
    demo: "#"
  },
  {
    title: "Heart Disease Prediction",
    description: "Heart Disease Prediction website using Machine Learning.",
    video: "https://res.cloudinary.com/daspunqvs/video/upload/v1759673409/Recording_2025-10-05_193947_iwkoku.mp4",
    tech: ["Flask", "MongoDB", "Node.js", "Express.js", "React"],
    github: "#",
    demo: "#"
  },
  {
    title: "Blogging Platform",
    description: "Blogging Platform with user authentication, post creation, and real-time chat features.",
    video: "https://res.cloudinary.com/daspunqvs/video/upload/v1759673043/Recording_2025-10-05_193118_lgvsok.mp4",
    tech: ["React", "Node.js", "MongoDB", "Express.js", "Multer", "Socket.io"],
    github: "#",
    demo: "#"
  },
  {
    title: "Readme Generator",
    description: "Readme Generator Fully Frontend Based application.",
    video: "https://res.cloudinary.com/daspunqvs/video/upload/v1759674221/Screen_Recording_2025-10-05_195303_xznitf.mp4",
    tech: ["React", "TypeScript", "Tailwind CSS", "Framer Motion"],
    github: "#",
    demo: "#"
  }
];

export function Projects() {
  return (
    <section id="projects" className="section-padding">
      <div className="container-wide mx-auto px-4">
        <div className="text-center mb-16 animate-fade-up-minimal">
          <h2 className="heading-lg mb-6">Featured Projects</h2>
          <p className="text-text-secondary text-lg max-w-2xl mx-auto">
            Here are some of the projects I've worked on recently. Each one represents
            a unique challenge and solution.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <Card
              key={project.title}
              className="card-minimal hover-lift-minimal group overflow-hidden"
              style={{
                animationDelay: `${index * 100}ms`,
                animation: 'fade-up-minimal 0.6s ease-out forwards'
              }}
            >
              <div className="relative overflow-hidden">
                <video
                  src={project.video}
                  alt={project.title}
                  className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-500"
                  autoPlay
                  loop
                  muted
                  playsInline
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
              </div>

              <CardHeader className="pb-3">
                <CardTitle className="text-text-primary font-jakarta text-lg">
                  {project.title}
                </CardTitle>
                <CardDescription className="text-text-secondary text-sm">
                  {project.description}
                </CardDescription>
              </CardHeader>

              <CardContent className="space-y-4 pt-0">
                <div className="flex flex-wrap gap-3">
                  {project.tech.map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1 bg-muted text-text-secondary text-sm rounded-full"
                    >{tech}
                    </span>
                  ))}
                </div>

                <div className="flex gap-3">
                  <button className="btn-outline-minimal text-sm flex-1 flex items-center justify-center">
                    <Github className="mr-2 h-4 w-4" />
                    Code
                  </button>
                  <button className="btn-minimal text-sm flex-1 flex items-center justify-center">
                    <ExternalLink className="mr-2 h-4 w-4" />
                    Demo
                  </button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
