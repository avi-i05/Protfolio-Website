import { useState } from "react";
import { Navigation } from "@/components/Navigation";
import { ThemeToggle } from "@/components/ThemeToggle";
import { WelcomeAnimation } from "@/components/WelcomeAnimation";
import { Hero } from "@/components/Hero";
import { About } from "@/components/About";
import { Projects } from "@/components/Projects";
import { Skills } from "@/components/Skills";
import { Timeline } from "@/components/Timeline";
import { Resume } from "@/components/Resume";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";

const Index = () => {
  const [showWelcome, setShowWelcome] = useState(true);

  if (showWelcome) {
    return <WelcomeAnimation onComplete={() => setShowWelcome(false)} />;
  }

  return (
    <div className="min-h-screen bg-background animate-fade-in">
      <Navigation />
      <ThemeToggle />
      
      <main>
        <Hero />
        <About />
        <Projects />
        <Skills />
        <Timeline />
        <Resume />
        <Contact />
      </main>
      
      <Footer />
    </div>
  );
};

export default Index;
