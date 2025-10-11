import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useEffect, useRef, useState } from "react";
import { Code, Database, Cloud, Smartphone, Server, Palette, Globe, Zap } from "lucide-react";
import LogoLoop from './LogoLoop';
import { 
  SiReact, 
  SiNextdotjs, 
  SiTypescript, 
  SiTailwindcss, 
  SiNodedotjs, 
  SiExpress, 
  SiMongodb, 
  SiPostgresql, 
  SiGit, 
  SiGithub, 
  SiDocker, 
  SiAwsamplify, 
  SiFirebase, 
  SiGraphql, 
  SiRedux,
  SiJavascript,
  SiHtml5,
  SiCss3,
  SiPython,
  SiDjango,
  SiFlutter,
  SiAndroid,
  SiIos,
  SiFigma,
  SiAdobexd,
  SiSass,
  SiBootstrap,
  SiMui,
  SiJest,
  SiTestinglibrary,
  SiWebpack,
  SiBabel,
  SiEslint,
  SiPrettier,
  SiVercel,
  SiNetlify,
  SiHeroku,
  SiNpm,
  SiYarn,
  SiPnpm,
  SiLinux,
  
  SiApple,
 
  SiJira,
  SiTrello,
  SiSlack,
  SiDiscord
} from 'react-icons/si';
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
  { number: "25+", label: "Projects Completed" },
  { number: "15+", label: "Technologies Mastered" },
  { number: "100%", label: "Client Satisfaction" },
  { number: "1", label: "Live Real World Application" }
];
const techLogos = [
  // Frontend
  { node: <SiHtml5 size={24} color="#E34F26" />, title: "HTML5", href: "https://developer.mozilla.org/en-US/docs/Web/HTML" },
  { node: <SiCss3 size={24} color="#1572B6" />, title: "CSS3", href: "https://developer.mozilla.org/en-US/docs/Web/CSS" },
  { node: <SiSass size={24} color="#CC6699" />, title: "Sass", href: "https://sass-lang.com" },
  { node: <SiBootstrap size={24} color="#7952B3" />, title: "Bootstrap", href: "https://getbootstrap.com" },
  { node: <SiMui size={24} color="#0081CB" />, title: "Material-UI", href: "https://mui.com" },
  { node: <SiJavascript size={24} color="#F7DF1E" />, title: "JavaScript", href: "https://developer.mozilla.org/en-US/docs/Web/JavaScript" },
  { node: <SiTypescript size={24} color="#3178C6" />, title: "TypeScript", href: "https://www.typescriptlang.org" },
  { node: <SiReact size={24} color="#61DAFB" />, title: "React", href: "https://react.dev" },
  { node: <SiNextdotjs size={24} color="#000000" />, title: "Next.js", href: "https://nextjs.org" },
  { node: <SiRedux size={24} color="#764ABC" />, title: "Redux", href: "https://redux.js.org" },
  { node: <SiTailwindcss size={24} color="#38BDF8" />, title: "Tailwind CSS", href: "https://tailwindcss.com" },
  
  // Backend
  { node: <SiNodedotjs size={24} color="#339933" />, title: "Node.js", href: "https://nodejs.org" },
  { node: <SiExpress size={24} color="#000000" />, title: "Express", href: "https://expressjs.com" },
  { node: <SiPython size={24} color="#3776AB" />, title: "Python", href: "https://www.python.org" },
  { node: <SiDjango size={24} color="#092E20" />, title: "Django", href: "https://www.djangoproject.com" },
  
  // Mobile
  { node: <SiReact size={24} color="#61DAFB" />, title: "React Native", href: "https://reactnative.dev" },
  { node: <SiFlutter size={24} color="#02569B" />, title: "Flutter", href: "https://flutter.dev" },
  { node: <SiAndroid size={24} color="#3DDC84" />, title: "Android", href: "https://developer.android.com" },
  { node: <SiIos size={24} color="#000000" />, title: "iOS", href: "https://developer.apple.com/ios/" },
  
  // Databases
  { node: <SiMongodb size={24} color="#47A248" />, title: "MongoDB", href: "https://www.mongodb.com" },
  { node: <SiPostgresql size={24} color="#4169E1" />, title: "PostgreSQL", href: "https://www.postgresql.org" },
  { node: <SiFirebase size={24} color="#FFCA28" />, title: "Firebase", href: "https://firebase.google.com" },
  
  // Testing
  { node: <SiJest size={24} color="#C21325" />, title: "Jest", href: "https://jestjs.io" },
  { node: <SiTestinglibrary size={24} color="#E33332" />, title: "Testing Library", href: "https://testing-library.com" },
  
  // Build Tools
  { node: <SiWebpack size={24} color="#8DD6F9" />, title: "Webpack", href: "https://webpack.js.org" },
  { node: <SiBabel size={24} color="#F9DC3E" />, title: "Babel", href: "https://babeljs.io" },
  
  // Version Control & CI/CD
  { node: <SiGit size={24} color="#F05032" />, title: "Git", href: "https://git-scm.com" },
  { node: <SiGithub size={24} color="#181717" />, title: "GitHub", href: "https://github.com" },
  { node: <SiDocker size={24} color="#2496ED" />, title: "Docker", href: "https://www.docker.com" },
  
  // Cloud & Hosting
  { node: <SiAwsamplify size={24} color="#FF9900" />, title: "AWS Amplify", href: "https://aws.amazon.com/amplify" },
  { node: <SiVercel size={24} color="#000000" />, title: "Vercel", href: "https://vercel.com" },
  { node: <SiNetlify size={24} color="#00C7B7" />, title: "Netlify", href: "https://www.netlify.com" },
  { node: <SiHeroku size={24} color="#430098" />, title: "Heroku", href: "https://www.heroku.com" },
  
  // Package Managers
  { node: <SiNpm size={24} color="#CB3837" />, title: "npm", href: "https://www.npmjs.com" },
  { node: <SiYarn size={24} color="#2C8EBB" />, title: "Yarn", href: "https://yarnpkg.com" },
  { node: <SiPnpm size={24} color="#F69220" />, title: "pnpm", href: "https://pnpm.io" },
  
  // Design & Prototyping
  { node: <SiFigma size={24} color="#F24E1E" />, title: "Figma", href: "https://www.figma.com" },
  { node: <SiAdobexd size={24} color="#FF26BE" />, title: "Adobe XD", href: "https://www.adobe.com/products/xd.html" },
  
  // Code Quality
  { node: <SiEslint size={24} color="#4B32C3" />, title: "ESLint", href: "https://eslint.org" },
  { node: <SiPrettier size={24} color="#F7B93E" />, title: "Prettier", href: "https://prettier.io" },
  
  // Operating Systems
  { node: <SiLinux size={24} color="#FCC624" />, title: "Linux", href: "https://www.linux.org" },
  
  
  // Development Tools
 
  { node: <SiJira size={24} color="#0052CC" />, title: "Jira", href: "https://www.atlassian.com/software/jira" },
  { node: <SiTrello size={24} color="#0052CC" />, title: "Trello", href: "https://trello.com" },
  { node: <SiSlack size={24} color="#4A154B" />, title: "Slack", href: "https://slack.com" },
  { node: <SiDiscord size={24} color="#5865F2" />, title: "Discord", href: "https://discord.com" }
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
        <div style={{ height: '200px', position: 'relative', overflow: 'hidden' }}>
          <LogoLoop
            logos={techLogos}
            speed={50}
            direction="left"
            logoHeight={48}
            gap={40}
            pauseOnHover
            scaleOnHover
            fadeOut
            fadeOutColor="#ffffff"
            ariaLabel="Technology partners"
          />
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
              className={`card-elevated transition-all duration-500 hover:scale-105 ${hoveredCategory === categoryIndex ? 'ring-2 ring-primary/20' : ''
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
