import {
  Award,
  BadgeCheck,
  Code2,
  GitPullRequest,
  GraduationCap,
  Trophy,
} from "lucide-react";

const contributions = [
  {
    title: "Theme-aware Bootstrap Dialogs",
    pullRequest: "PR #43432",
    url: "https://github.com/twbs/bootstrap/pull/43432",
    status: "Open",
  },
  {
    title: "Screen-time Warning Timer",
    pullRequest: "PR #8596",
    url: "https://github.com/fork-commit-merge/fork-commit-merge/pull/8596",
    status: "Merged",
  },
  {
    title: "add accessible heading to gameplay screen",
    pullRequest: "PR #249",
    url: "https://github.com/hannahro15/Musical-Match-Saga/pull/249",
    status: "Merged",
  }
];

const credentials = [
  {
    title: "Web Apps with Firebase",
    detail: "Google for Developers · Badge",
    icon: BadgeCheck,
  },
  {
    title: "Frontend Developer · SQL · JavaScript",
    detail: "HackerRank certificates",
    icon: Code2,
  },
  {
    title: "College Hackathon ",
    detail: "Invertis University · 2024",
    icon: Trophy,
  },
];

function Status({ children, variant = "" }) {
  return (
    <span className={`achievement-status ${variant ? `achievement-status--${variant}` : ""}`}>
      {children}
    </span>
  );
}

export function Resume() {
  return (
    <section id="resume" className="section-padding achievement-section" aria-labelledby="achievement-heading">
      <div className="container-wide mx-auto px-4">
        <header className="achievement-header">
          <div>
            <p className="achievement-header__eyebrow">Recognition &amp; growth</p>
            <h2 id="achievement-heading" className="heading-lg achievement-header__title">Achievements &amp; Rewards</h2>
          </div>
          <p className="achievement-header__copy">
            Recognition, certifications, and open-source contributions.
          </p>
        </header>

        <div className="achievement-layout">
          <article className="achievement-feature">
            <div className="achievement-feature__top">
              <span className="achievement-feature__icon">
                <Award size={23} aria-hidden="true" />
              </span>
              <Status variant="recognition">2025 · Recognition</Status>
            </div>
            <div className="achievement-feature__body">
              <p className="achievement-feature__eyebrow">Featured achievement</p>
              <h3 className="font-jakarta">Performer &amp; Leadership Award</h3>
              <p className="achievement-feature__organization">Zidio Development</p>
              <p className="achievement-feature__description">
                Recognized for exceptional performance and leadership during the internship.
              </p>
            </div>
            <Award className="achievement-feature__watermark" size={190} aria-hidden="true" />
          </article>

          <article className="achievement-contributions" aria-labelledby="contributions-heading">
            <header className="achievement-contributions__header">
              <span className="achievement-contributions__icon">
                <GitPullRequest size={20} aria-hidden="true" />
              </span>
              <div>
                <h3 id="contributions-heading" className="font-jakarta">Open-Source Contributions</h3>
                <p>Bootstrap dialog styling and a screen-time warning timer.</p>
              </div>
            </header>
            <div className="achievement-contributions__list">
              {contributions.map((contribution, index) => (
                <div key={contribution.pullRequest} className="achievement-contribution">
                  <span className="achievement-contribution__index" aria-hidden="true">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <div className="achievement-contribution__copy">
                    <p>{contribution.title}</p>
                    <span><a href={contribution.url} target="_blank" rel="noopener noreferrer">{contribution.pullRequest}</a></span>
                  </div>
                  <Status variant={contribution.status.toLowerCase()}>{contribution.status}</Status>
                </div>
              ))}
            </div>
          </article>
        </div>

        <section className="achievement-credentials" aria-labelledby="credentials-heading">
          <header className="achievement-credentials__header">
            <div>
              <p className="achievement-header__eyebrow">Learning &amp; milestones</p>
              <h3 id="credentials-heading" className="font-jakarta">Certifications &amp; milestones</h3>
            </div>
            <span className="achievement-credentials__count">
              {String(credentials.length).padStart(2, "0")} entries
            </span>
          </header>
          <div className="credential-grid">
            {credentials.map((credential, index) => {
              const Icon = credential.icon;

              return (
                <article key={credential.title} className="credential-item">
                  <span className="credential-item__index" aria-hidden="true">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="credential-item__icon">
                    <Icon size={18} aria-hidden="true" />
                  </span>
                  <div className="credential-item__copy">
                    <h4>{credential.title}</h4>
                    <p>{credential.detail}</p>
                  </div>
                </article>
              );
            })}
          </div>
        </section>
      </div>
    </section>
  );
}
