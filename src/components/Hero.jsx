import { useEffect, useRef, useState } from "react";
import {
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useTransform,
} from "motion/react";
import { ArrowDown, Download, Mail } from "lucide-react";
import profileImage from "@/assets/avi.png";
import fallbackImage from "@/assets/avipeeps.png";

const INTRO_TEXT =
  "I craft digital experiences with modern technologies, building scalable applications that make a difference.";

export function Hero() {
  const heroRef = useRef(null);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end end"],
  });
  const portraitProgress = useTransform(scrollYProgress, (progress) =>
    window.innerWidth <= 900 ? Math.min(progress / 0.55, 1) : progress,
  );
  const portraitX = useTransform(portraitProgress, (progress) => {
    return `${27 * progress}vw`;
  });
  const portraitScale = useTransform(portraitProgress, [0, 1], [1.04, 0.55]);
  const nameX = useTransform(
    scrollYProgress,
    (progress) => `${progress * (window.innerWidth <= 900 ? -18 : -3)}vw`,
  );
  const nameScale = useTransform(scrollYProgress, [0, 1], [1, 0.72]);
  const nameY = useTransform(
    scrollYProgress,
    (progress) => {
      if (window.innerWidth <= 900) {
        return `${-8 * Math.min(progress / 0.25, 1)}vh`;
      }

      const settle = Math.max(0, Math.min((progress - 0.35) / 0.3, 1));
      return `${-1 * settle}vh`;
    },
  );
  const roleX = useTransform(scrollYProgress, (progress) =>
    window.innerWidth <= 900 ? "0px" : `${12 * progress}vw`,
  );
  const roleOpacity = useTransform(scrollYProgress, (progress) => {
    const narrow = window.innerWidth <= 900;
    const fadeStart = narrow ? 0.35 : 0.12;
    const fadeEnd = narrow ? 0.5 : 0.3;
    const fade = Math.max(
      0,
      Math.min((progress - fadeStart) / (fadeEnd - fadeStart), 1),
    );
    return 1 - fade;
  });
  const detailsWidth = useTransform(scrollYProgress, (progress) => {
    if (window.innerWidth > 900) {
      return "min(38vw, 600px)";
    }

    const resize = Math.max(0, Math.min((progress - 0.55) / 0.02, 1));
    return `${88 - 38 * resize}%`;
  });
  const detailsY = useTransform(scrollYProgress, (progress) => {
    if (window.innerWidth <= 900) {
      const compactMobile =
        window.innerWidth <= 360 && window.innerHeight <= 760;
      const initialY = window.innerHeight * (compactMobile ? 0.24 : 0.32);
      const lift = Math.max(0, Math.min((progress - 0.55) / 0.15, 1));
      return `${initialY * (1 - lift)}px`;
    }

    const settle = Math.max(0, Math.min((progress - 0.45) / 0.27, 1));
    return `${28 * (1 - settle)}px`;
  });
  const detailsOpacity = useTransform(scrollYProgress, (progress) => {
    const narrow = window.innerWidth <= 900;
    const start = narrow ? 0.5 : 0.62;
    const end = narrow ? 0.65 : 0.78;
    return Math.max(0, Math.min((progress - start) / (end - start), 1));
  });
  const detailsVisibility = useTransform(scrollYProgress, (progress) => {
    const start = window.innerWidth <= 900 ? 0.5 : 0.62;
    return progress >= start ? "visible" : "hidden";
  });
  const hintOpacity = useTransform(scrollYProgress, [0, 0.16], [0, 1]);
  const [shouldTypeIntro, setShouldTypeIntro] = useState(Boolean(reduceMotion));
  const [typedIntro, setTypedIntro] = useState(
    reduceMotion ? INTRO_TEXT : "",
  );
  const [typingComplete, setTypingComplete] = useState(Boolean(reduceMotion));

  useMotionValueEvent(scrollYProgress, "change", (progress) => {
    const start = window.innerWidth <= 900 ? 0.5 : 0.62;
    if (progress >= start) {
      setShouldTypeIntro(true);
    }
  });

  useEffect(() => {
    if (reduceMotion) {
      setTypedIntro(INTRO_TEXT);
      setTypingComplete(true);
      return;
    }

    if (!shouldTypeIntro || typingComplete) {
      return;
    }

    let index = 0;
    const interval = window.setInterval(() => {
      index += 1;
      setTypedIntro(INTRO_TEXT.slice(0, index));

      if (index >= INTRO_TEXT.length) {
        window.clearInterval(interval);
        setTypingComplete(true);
      }
    }, 40);

    return () => window.clearInterval(interval);
  }, [reduceMotion, shouldTypeIntro, typingComplete]);

  const handleImageError = (event) => {
    event.currentTarget.onerror = null;
    event.currentTarget.src = fallbackImage;
  };

  const scrollToContact = () => {
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      ref={heroRef}
      className={`scroll-hero${reduceMotion ? " scroll-hero--static" : ""}`}
      id="home"
    >
      <div className="scroll-hero__stage">
        <div className="scroll-hero__glow" aria-hidden="true" />

        <motion.div
          className="scroll-hero__portrait-frame"
          aria-hidden="true"
          style={
            reduceMotion
              ? undefined
              : { x: portraitX, scale: portraitScale, rotate: -2 }
          }
        />

        <motion.div
          className="scroll-hero__portrait"
          style={
            reduceMotion
              ? undefined
              : { x: portraitX, scale: portraitScale }
          }
        >
          <img
            src={profileImage}
            alt="Avi Sharma"
            className="h-full w-full object-cover"
            onError={handleImageError}
          />
        </motion.div>

        <motion.div
          className="scroll-hero__identity"
          style={
            reduceMotion
              ? undefined
              : { x: nameX, y: nameY, scale: nameScale }
          }
        >
          <h1 className="scroll-hero__name font-jakarta font-light tracking-tight text-gradient-minimal">
            Avi Sharma
          </h1>
          <p className="scroll-hero__tagline">
            Building thoughtful digital experiences.
          </p>
        </motion.div>

        <motion.div
          className="scroll-hero__role-group"
          style={
            reduceMotion
              ? undefined
              : { opacity: roleOpacity, x: roleX }
          }
        >
          <p className="scroll-hero__role">Full Stack Developer</p>
        </motion.div>

        <motion.div
          className="scroll-hero__details"
          style={
            reduceMotion
              ? { visibility: detailsVisibility }
              : {
                  opacity: detailsOpacity,
                  visibility: detailsVisibility,
                  y: detailsY,
                  width: detailsWidth,
                }
          }
        >
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-primary">
            Hello, I&apos;m
          </p>
          <h2 className="heading-md mb-4 text-text-primary">
            Full Stack Developer
          </h2>
          <p className="scroll-hero__typed-intro mb-6 max-w-xl text-base leading-relaxed text-text-secondary md:text-lg">
            <span aria-hidden="true">{typedIntro}</span>
            <span className="sr-only">{INTRO_TEXT}</span>
          </p>
          <div className="flex flex-wrap gap-3">
            <button
              className="btn-minimal"
              onClick={scrollToContact}
              type="button"
            >
              <Mail className="mr-2 h-5 w-5" />
              Get in Touch
            </button>
            <a
              className="btn-outline-minimal"
              href="/Avi_Sharma_Resume.pdf"
              rel="noreferrer"
              target="_blank"
            >
              <Download className="mr-2 h-5 w-5" />
              Download Resume
            </a>
          </div>
        </motion.div>

        <motion.div
          className="scroll-hero__hint"
          style={reduceMotion ? undefined : { opacity: hintOpacity }}
          aria-hidden="true"
        >
          <span>Scroll to explore</span>
          <ArrowDown className="h-5 w-5" />
        </motion.div>
      </div>
    </section>
  );
}
