import { motion, AnimatePresence } from "framer-motion";
import { ExternalLink, Github } from "lucide-react";
import { useState, useEffect } from "react";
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
    github: "https://github.com/avi-i05/EAP",
    demo: "https://eap-frontend-neon.vercel.app/"
  },
  {
    title: "Heart Disease Prediction",
    description: "Heart Disease Prediction website using Machine Learning.",
    video: "https://res.cloudinary.com/daspunqvs/video/upload/v1759673409/Recording_2025-10-05_193947_iwkoku.mp4",
    tech: ["Flask", "MongoDB", "Node.js", "Express.js", "React"],
    github: "https://github.com/avi-i05/Heart",
    demo: "https://myapp-client.onrender.com"
  },
  {
    title: "Blogging Platform",
    description: "Blogging Platform with user authentication, post creation, and real-time chat features.",
    video: "https://res.cloudinary.com/daspunqvs/video/upload/v1759673043/Recording_2025-10-05_193118_lgvsok.mp4",
    tech: ["React", "Node.js", "MongoDB", "Express.js", "Multer", "Socket.io"],
    github: "https://github.com/avi-i05/Blog",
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

const ProjectCard = ({ project, index }) => {
  const [isHovered, setIsHovered] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth <= 768);
    };
    
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  return (
    <motion.div
      className="relative h-[400px] rounded-2xl overflow-hidden group bg-card shadow-lg hover:shadow-xl transition-shadow duration-300"
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      onMouseEnter={() => !isMobile && setIsHovered(true)}
      onMouseLeave={() => !isMobile && setIsHovered(false)}
      onClick={() => isMobile && setIsHovered(!isHovered)}
    >
      {/* Background Video */}
      <div className="absolute inset-0 w-full h-full">
        <video
          src={project.video}
          className="w-full h-full object-cover"
          autoPlay
          loop
          muted
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/70 to-transparent" />
      </div>

      {/* Content */}
      <div className="relative z-10 h-full flex flex-col justify-end p-6 ">
        <div className="bg-gradient-to-t from-black/80 to-transparent -mx-6 -mb-6 px-6 pb-6 pt-16 -mt-16">
          <div className="space-y-4">
            <motion.h3 
              className="text-2xl font-bold text-text-primary mb-8"
              initial={{ y: 0 }}
              animate={{ y: isHovered ? -100 : 0 }}
            >
              {project.title}
            </motion.h3>
            
            <AnimatePresence>
              {isHovered || isMobile ? (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 20 }}
                  className="space-y-4"
                >
                  <p className="text-sm text-text-secondary">{project.description}</p>
                  
                  <div className="flex flex-wrap gap-2">
                    {project.tech.map((tech) => (
                      <span
                        key={tech}
                        className="px-2 py-1 bg-white/10 text-xs rounded-full"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="flex gap-3 pt-2">
                    {project.github !== "#" && (
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          window.open(project.github, "_blank");
                        }}
                        className="btn-outline-minimal flex-1 flex items-center justify-center gap-2 px-4 py-2"
                      >
                        <Github className="h-4 w-4" />
                        <span>Code</span>
                      </button>
                    )}
                    {project.demo !== "#" && (
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          window.open(project.demo, "_blank");
                        }}
                        className="btn-minimal flex-1 flex items-center justify-center gap-2 px-4 py-2"
                      >
                        <ExternalLink className="h-4 w-4" />
                        <span>Live Demo</span>
                      </button>
                    )}
                  </div>
                </motion.div>
              ) : (
                <motion.div
                  initial={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="absolute bottom-6 left-6 right-6 mt-5"
                >
                  <div className="flex flex-wrap gap-2">
                    {project.tech.slice(0, 3).map((tech) => (
                      <span key={tech} className="px-2 py-1 bg-white/10 text-xs rounded-full">
                        {tech}
                      </span>
                    ))}
                    {project.tech.length > 3 && (
                      <span className="px-2 py-1 bg-white/10 text-xs rounded-full">
                        +{project.tech.length - 3}
                      </span>
                    )}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export function Projects() {
  return (
    <section id="projects" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="heading-lg text-text-primary mb-4">Featured Projects</h2>
          <p className="text-text-secondary text-lg max-w-2xl mx-auto">
            Here are some of the projects I've worked on recently. Each one represents
            a unique challenge and solution.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <ProjectCard key={project.title} project={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
