import { useEffect, useRef, useState } from "react";
import {
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Github,
  Play,
} from "lucide-react";
import { useReducedMotion } from "motion/react";
import { flushSync } from "react-dom";
import anigharScreenshot from "@/assets/anighar.png";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
} from "@/components/ui/carousel";

const projects = [
  {
    title: "AniGhar",
    description:
      "A full-stack e-commerce platform with payment integration, inventory management, and an analytics dashboard.",
     video:"https://res.cloudinary.com/daspunqvs/video/upload/v1759671782/Screen_Recording_2025-10-05_191203_m4plbk.mp4" ,
     tech: ["React", "Node.js", "MongoDB", "TypeScript", "Razorpay"],
     github: null,
     demo: "https://ani-client-khaki.vercel.app/",
    poster: "https://res.cloudinary.com/daspunqvs/video/upload/v1759671782/Screen_Recording_2025-10-05_191203_m4plbk.mp4",
  },
  {
    title: "Excel Analytics Platform",
    description:
      "An Excel analytics platform with data visualizations, reporting, and AI insights.",
    video:
      "https://res.cloudinary.com/daspunqvs/video/upload/v1759672424/Screen_Recording_2025-10-05_192320_pcglqb.mp4",
    tech: ["React", "Express.js", "MongoDB", "Node.js", "Chart.js"],
    github: "https://github.com/avi-i05/EAP",
    demo: "https://eap-frontend-neon.vercel.app/",
    poster:
      "https://res.cloudinary.com/daspunqvs/video/upload/so_1/v1759672424/Screen_Recording_2025-10-05_192320_pcglqb.jpg",
  },
  {
    title: "Heart Disease Prediction",
    description: "A website for heart disease prediction using machine learning.",
    video:
      "https://res.cloudinary.com/daspunqvs/video/upload/v1759673409/Recording_2025-10-05_193947_iwkoku.mp4",
    tech: ["Flask", "MongoDB", "Node.js", "Express.js", "React"],
    github: "https://github.com/avi-i05/Heart",
    demo: "https://myapp-client.onrender.com",
    poster:
      "https://res.cloudinary.com/daspunqvs/video/upload/so_1/v1759673409/Recording_2025-10-05_193947_iwkoku.jpg",
  },
  {
    title: "Blogging Platform",
    description:
      "A blogging platform with user authentication, post creation, and real-time chat.",
    video:
      "https://res.cloudinary.com/daspunqvs/video/upload/v1759673043/Recording_2025-10-05_193118_lgvsok.mp4",
    tech: ["React", "Node.js", "MongoDB", "Express.js", "Multer", "Socket.io"],
    github: "https://github.com/avi-i05/Blog",
    demo: null,
    poster:
      "https://res.cloudinary.com/daspunqvs/video/upload/so_1/v1759673043/Recording_2025-10-05_193118_lgvsok.jpg",
  },
  {
    title: "README Generator",
    description: "A frontend-only application for generating README files.",
    video:
      "https://res.cloudinary.com/daspunqvs/video/upload/v1759674221/Screen_Recording_2025-10-05_195303_xznitf.mp4",
    tech: ["React", "TypeScript", "Tailwind CSS", "Framer Motion"],
    github: 'https://github.com/avi-i05/Readme-G',
    demo: 'https://readme-g.vercel.app/#landing',
    poster:
      "https://res.cloudinary.com/daspunqvs/video/upload/so_1/v1759674221/Screen_Recording_2025-10-05_195303_xznitf.jpg",
  },
];

function ProjectMedia({ project }) {
  const mediaRef = useRef(null);
  const videoRef = useRef(null);
  const reduceMotion = useReducedMotion();
  const [isInView, setIsInView] = useState(false);
  const [shouldLoad, setShouldLoad] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [playbackRequested, setPlaybackRequested] = useState(false);
  const [hasError, setHasError] = useState(false);
  const [playbackBlocked, setPlaybackBlocked] = useState(false);
  const [manualPlayRequested, setManualPlayRequested] = useState(false);
  const [posterFailed, setPosterFailed] = useState(false);

  useEffect(() => {
    if (!project.video || !mediaRef.current) return undefined;

    if (!("IntersectionObserver" in window)) {
      setIsInView(true);
      return undefined;
    }

    const observer = new IntersectionObserver(
      ([entry]) => setIsInView(entry.isIntersecting),
      { threshold: 0.15 },
    );
    observer.observe(mediaRef.current);

    return () => observer.disconnect();
  }, [project.video]);

  useEffect(() => {
    if (isInView && !reduceMotion) {
      setShouldLoad(true);
      setPlaybackRequested(true);
    } else if (!isInView || (reduceMotion && !manualPlayRequested)) {
      setPlaybackRequested(false);
      if (!isInView) setManualPlayRequested(false);
    }
  }, [isInView, manualPlayRequested, reduceMotion]);

  useEffect(() => {
    const video = videoRef.current;
    if (!video || !shouldLoad) return;

    if (
      !isInView ||
      hasError ||
      !playbackRequested ||
      (reduceMotion && !manualPlayRequested)
    ) {
      video.pause();
      return;
    }

    if (manualPlayRequested) return;

    video.muted = true;
    const playback = video.play();
    playback?.then(
      () => setPlaybackBlocked(false),
      () => {
        if (isInView) {
          setPlaybackBlocked(true);
          setIsPlaying(false);
          setPlaybackRequested(false);
        }
      },
    );
  }, [
    hasError,
    isInView,
    manualPlayRequested,
    playbackRequested,
    reduceMotion,
    shouldLoad,
  ]);

  const handlePlay = () => {
    const video = videoRef.current;
    const retryLoad = hasError;
    flushSync(() => {
      setHasError(false);
      setPlaybackBlocked(false);
      setShouldLoad(true);
      setManualPlayRequested(true);
      setPlaybackRequested(true);
    });

    if (!video) return;

    video.muted = true;
    if (retryLoad) video.load();
    const playback = video.play();
    playback?.then(
      () => setPlaybackBlocked(false),
      () => {
        setPlaybackBlocked(true);
        setIsPlaying(false);
        setPlaybackRequested(false);
      },
    );
  };

  return (
    <div
      ref={project.video ? mediaRef : undefined}
      className="relative aspect-video overflow-hidden border-b border-border/40 bg-surface lg:col-span-3 lg:aspect-auto lg:min-h-[31rem] lg:border-b-0 lg:border-r"
    >
      {project.image ? (
        <img
          src={project.image}
          alt={`${project.title} screenshot`}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105 motion-reduce:transition-none motion-reduce:group-hover:scale-100"
          loading="lazy"
        />
      ) : (
        <video
          ref={videoRef}
          src={shouldLoad ? project.video : undefined}
          poster={shouldLoad ? project.poster : undefined}
          aria-label={`${project.title} preview`}
          className="absolute inset-0 h-full w-full object-cover"
          muted
          playsInline
          loop
          preload="none"
          onPlay={() => {
            setIsPlaying(true);
            setPlaybackBlocked(false);
          }}
          onPause={() => {
            setIsPlaying(false);
            setPlaybackRequested(false);
          }}
          onError={() => {
            setHasError(true);
            setPlaybackBlocked(true);
            setIsPlaying(false);
            setPlaybackRequested(false);
          }}
        />
      )}
      {!project.image && !isPlaying && !playbackRequested && (
        <div className="absolute inset-0 flex items-center justify-center bg-black/20">
          {posterFailed ? (
            <div
              aria-hidden="true"
              className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-surface to-card px-6 text-center font-jakarta text-lg font-semibold text-text-secondary"
            >
              {project.title}
            </div>
          ) : (
            <img
              src={project.poster}
              alt=""
              aria-hidden="true"
              className="absolute inset-0 h-full w-full object-cover"
              loading="lazy"
              decoding="async"
              onError={() => setPosterFailed(true)}
            />
          )}
          <div className="absolute inset-0 bg-black/20" aria-hidden="true" />
          <div className="relative z-10 flex flex-col items-center gap-3 px-4 text-center">
            <button
              type="button"
              aria-label={`Play ${project.title} preview`}
              onClick={handlePlay}
              className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-background/90 px-4 py-2.5 text-sm font-semibold text-text-primary shadow-lg backdrop-blur transition-colors hover:bg-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background motion-reduce:transition-none"
            >
              <Play aria-hidden="true" className="h-4 w-4 fill-current" />
              Play preview
            </button>
            {(hasError || playbackBlocked) && (
              <p className="rounded-full bg-black/60 px-3 py-1 text-xs text-white">
                {hasError
                  ? "Preview unavailable — tap to try again"
                  : "Playback blocked — tap to try again"}
              </p>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

function ProjectActions({ project }) {
  return (
    <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-border/50 pt-4">
      {project.github && (
        <a
          href={project.github}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-outline-minimal flex items-center justify-center gap-2 px-4 py-2 text-sm"
        >
          <Github aria-hidden="true" className="h-4 w-4" />
          Source Code
        </a>
      )}
      {project.demo && (
        <a
          href={project.demo}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-minimal flex items-center justify-center gap-2 px-4 py-2 text-sm"
        >
          <ExternalLink aria-hidden="true" className="h-4 w-4" />
          Live Demo
        </a>
      )}
      {!project.github && !project.demo && (
        <span className="text-sm text-text-tertiary">
          No public links listed
        </span>
      )}
    </div>
  );
}

function ProjectCard({ project, index }) {
  const featured = index === 0;

  return (
    <article
      className={`group grid grid-cols-1 overflow-hidden rounded-2xl border border-border/60 bg-card shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-primary/50 hover:shadow-lg motion-reduce:transition-none motion-reduce:hover:translate-y-0 lg:grid-cols-5 ${
        featured ? "ring-1 ring-primary/15 shadow-lg shadow-black/10" : ""
      }`}
    >
      <ProjectMedia project={project} />

      <div
        className="flex flex-col justify-center p-6 sm:p-8 lg:col-span-2 lg:p-10"
      >
        <div className="mb-4 flex flex-wrap items-center gap-3">
          <span className="font-mono text-xs font-semibold tracking-widest text-primary">
            {String(index + 1).padStart(2, "0")} /{" "}
            {String(projects.length).padStart(2, "0")}
          </span>
          {featured && (
            <span className="rounded-full border border-primary/30 bg-primary/10 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-primary">
              Featured project
            </span>
          )}
        </div>
        <h3
          className={`mb-3 font-jakarta font-semibold text-text-primary ${
            featured ? "text-2xl sm:text-3xl" : "text-2xl"
          }`}
        >
          {project.title}
        </h3>
        <p className="text-sm leading-relaxed text-text-secondary sm:text-base">
          {project.description}
        </p>

        <div className="mt-5 flex flex-wrap gap-2">
          {project.tech.map((technology) => (
            <span
              key={technology}
              className="rounded-full bg-primary/10 px-3 py-1 text-xs text-text-secondary"
            >
              {technology}
            </span>
          ))}
        </div>

        <ProjectActions project={project} />
      </div>
    </article>
  );
}

export function Projects() {
  const [carouselApi, setCarouselApi] = useState(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (!carouselApi) return undefined;

    const updateActiveIndex = () =>
      setActiveIndex(carouselApi.selectedScrollSnap());
    updateActiveIndex();
    carouselApi.on("select", updateActiveIndex);
    carouselApi.on("reInit", updateActiveIndex);

    return () => {
      carouselApi.off("select", updateActiveIndex);
      carouselApi.off("reInit", updateActiveIndex);
    };
  }, [carouselApi]);

  return (
    <section id="projects" className="bg-background py-20">
      <div className="container mx-auto px-4">
        <div className="mb-12 text-center sm:mb-16">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-primary">
            Selected work
          </p>
          <h2 className="heading-lg mb-4 text-text-primary">Project Showcase</h2>
          <p className="mx-auto max-w-2xl text-lg text-text-secondary">
            Swipe through a selection of projects I&apos;ve worked on.
          </p>
        </div>

        <Carousel
          setApi={setCarouselApi}
          opts={{
            align: "start",
            loop: false,
            duration: reduceMotion ? 0 : 25,
          }}
          aria-label="Project showcase"
        >
          <div className="mb-4 flex items-center justify-between gap-4">
            <p
              aria-live="polite"
              aria-atomic="true"
              className="font-mono text-xs font-semibold tracking-widest text-text-secondary"
            >
              PROJECT {String(activeIndex + 1).padStart(2, "0")} /{" "}
              {String(projects.length).padStart(2, "0")}
            </p>
            <div className="flex gap-2" role="group" aria-label="Project navigation">
              <button
                type="button"
                aria-label="Previous project"
                disabled={activeIndex === 0}
                onClick={() => carouselApi?.scrollPrev(reduceMotion)}
                className="grid h-10 w-10 place-items-center rounded-full border border-border bg-card text-text-primary transition-colors hover:border-primary hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary disabled:cursor-not-allowed disabled:opacity-40 motion-reduce:transition-none"
              >
                <ChevronLeft aria-hidden="true" className="h-5 w-5" />
              </button>
              <button
                type="button"
                aria-label="Next project"
                disabled={activeIndex === projects.length - 1}
                onClick={() => carouselApi?.scrollNext(reduceMotion)}
                className="grid h-10 w-10 place-items-center rounded-full border border-border bg-card text-text-primary transition-colors hover:border-primary hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary disabled:cursor-not-allowed disabled:opacity-40 motion-reduce:transition-none"
              >
                <ChevronRight aria-hidden="true" className="h-5 w-5" />
              </button>
            </div>
          </div>

          <CarouselContent className="ml-0">
            {projects.map((project, index) => (
              <CarouselItem
                key={project.title}
                className="pl-0"
                aria-label={`${project.title} project`}
              >
                <ProjectCard project={project} index={index} />
              </CarouselItem>
            ))}
          </CarouselContent>

          <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
            <div
              className="flex items-center gap-2"
              role="group"
              aria-label="Choose a project"
            >
              {projects.map((project, index) => (
                <button
                  key={project.title}
                  type="button"
                  aria-label={`Show ${project.title}`}
                  aria-current={activeIndex === index ? "true" : undefined}
                  onClick={() => carouselApi?.scrollTo(index, reduceMotion)}
                  className={`h-2 rounded-full transition-all motion-reduce:transition-none ${
                    activeIndex === index
                      ? "w-8 bg-primary"
                      : "w-2 bg-border hover:bg-primary/60"
                  }`}
                />
              ))}
            </div>
            <p className="text-xs text-text-tertiary">
              Swipe or drag to explore
            </p>
          </div>
        </Carousel>
      </div>
    </section>
  );
}
