import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "@/components/ThemeToggle";
import { Menu, X } from "lucide-react";

const navItems = [
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Journey", href: "#journey" },
  { label: "Achievements", href: "#resume" },
  { label: "Contact", href: "#contact" },
];

export function Navigation() {
  const [isOpen, setIsOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("");
  const [isScrolled, setIsScrolled] = useState(false);
  const [isHeroPassed, setIsHeroPassed] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 24);

      const hero = document.getElementById("home");
      const heroEnd = hero
        ? Math.max(0, hero.offsetTop + hero.offsetHeight - window.innerHeight) + 32
        : 50;
      const hasPassedHero = window.scrollY > heroEnd;
      setIsHeroPassed(hasPassedHero);
      if (!hasPassedHero) setIsOpen(false);

      const currentSection = navItems.find(({ href }) => {
        const element = document.getElementById(href.slice(1));
        if (!element) return false;
        const rect = element.getBoundingClientRect();
        return rect.top <= 120 && rect.bottom >= 120;
      });

      if (currentSection) setActiveSection(currentSection.href.slice(1));
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
    };
  }, []);

  const scrollToSection = (href) => {
    const element = document.querySelector(href);
    if (element) {
      const top = element.getBoundingClientRect().top + window.scrollY - 80;
      window.scrollTo({ top, behavior: "smooth" });
    }
    setIsOpen(false);
  };

  const renderNavItems = (mobile = false) => navItems.map((item) => {
    const isActive = activeSection === item.href.slice(1);
    return (
      <button
        key={item.label}
        type="button"
        aria-current={isActive ? "location" : undefined}
        onClick={() => scrollToSection(item.href)}
        className={`site-navigation__link${mobile ? " site-navigation__link--mobile" : ""}${isActive ? " is-active" : ""}`}
      >
        {item.label}
      </button>
    );
  });

  return (
    <nav
      aria-label="Main navigation"
      aria-hidden={!isHeroPassed}
      className={`site-navigation${isHeroPassed ? " is-visible" : ""}${isScrolled ? " is-scrolled" : ""}`}
    >
      <div className="site-navigation__inner">
        <a
          href="#home"
          className="site-navigation__brand"
          onClick={(event) => {
            event.preventDefault();
            window.scrollTo({ top: 0, behavior: "smooth" });
            setIsOpen(false);
          }}
        >
          Avi Sharma
        </a>

        <div className="site-navigation__desktop" aria-label="Page sections">
          {renderNavItems()}
          <ThemeToggle />
        </div>

        <div className="site-navigation__mobile-controls">
          <ThemeToggle />
          <Button
            variant="outline"
            size="icon"
            className="site-navigation__menu-button"
            onClick={() => setIsOpen((open) => !open)}
            aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={isOpen}
            aria-controls="site-mobile-navigation"
          >
            {isOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
          </Button>
        </div>
      </div>

      {isOpen && (
        <div id="site-mobile-navigation" className="site-navigation__mobile-menu">
          {renderNavItems(true)}
        </div>
      )}
    </nav>
  );
}
