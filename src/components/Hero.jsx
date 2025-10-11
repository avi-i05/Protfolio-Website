
import { ArrowDown, Download, Mail } from "lucide-react";
import profileImage from "@/assets/avipeeps.png";

export function Hero() {
  const scrollToContact = () => {
    const contactSection = document.getElementById('contact');
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="min-h-screen flex items-center justify-center section-padding" id="home">
      <div className="container-wide px-4 mx-auto">
        <div className="split-container">
          {/* Left side - Text content */}
          <div className="space-y-8 animate-slide-in-left">
            <div className="space-y-6">
              <p className="text-text-secondary text-lg font-medium tracking-wide uppercase">
                Hello, I'm
              </p>
              <h1 className="heading-xl text-gradient-minimal">
                Avi Sharma
              </h1>
              <h2 className="heading-lg text-text-primary">
                Full Stack Developer
              </h2>
            </div>

            <p className="text-text-secondary text-xl leading-relaxed max-w-lg">
              I craft exceptional digital experiences with modern technologies. 
              Passionate about creating scalable applications that make a difference.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <button 
                className="btn-minimal"
                onClick={scrollToContact}
              >
                <Mail className="mr-2 h-5 w-5" />
                Get In Touch
              </button>
              <button 
                className="btn-outline-minimal"
                onClick={() => { window.open('/Avi_Sharma_Resume.pdf', '_blank'); }}
                >
                <Download className="mr-2 h-5 w-5" />
                Download Resume
              </button>
            </div>
          </div>

          {/* Right side - Image */}
          <div className="flex justify-center lg:justify-end animate-slide-in-right">
            <div className="relative">
              <div className="w-80 h-80 lg:w-96 lg:h-96 rounded-3xl overflow-hidden hover-scale-minimal">
                <img
                  src={profileImage}
                  alt="Avi Sharma"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute -bottom-6 -right-6 w-24 h-24 bg-warm-accent rounded-2xl opacity-80"></div>
              <div className="absolute -top-6 -left-6 w-16 h-16 bg-cool-accent rounded-2xl opacity-60"></div>
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="flex justify-center mt-20 animate-gentle-bounce">
          <div className="flex flex-col items-center gap-2 text-text-secondary">
            <span className="text-sm font-medium">Scroll to explore</span>
            <ArrowDown className="h-5 w-5" />
          </div>
        </div>
      </div>
    </section>
  );
}
