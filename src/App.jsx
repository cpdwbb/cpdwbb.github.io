import { useEffect, useMemo, useState } from "react";
import {
  NavLink,
  Navigate,
  Outlet,
  Route,
  Routes,
  useLocation,
} from "react-router-dom";
import avatar from "../avatar.jpg";
import { defaultLanguage, getResumeData, getSiteConfig } from "./data";

const languageStorageKey = "portfolio-language";

function useReveal() {
  const location = useLocation();

  useEffect(() => {
    const elements = document.querySelectorAll(".reveal");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.16 }
    );

    elements.forEach((element) => {
      element.classList.remove("is-visible");
      observer.observe(element);
    });

    window.scrollTo({ top: 0, behavior: "auto" });

    return () => observer.disconnect();
  }, [location.pathname]);
}

function Counter({ value, suffix, label }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let frameId = 0;
    const duration = 1500;
    const start = performance.now();

    const tick = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.round(value * eased));
      if (progress < 1) {
        frameId = requestAnimationFrame(tick);
      }
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [value]);

  return (
    <article className="metric-card panel reveal">
      <div className="metric-line">
        <span className="metric-value">{count}</span>
        <span className="metric-unit">{suffix}</span>
      </div>
      <p>{label}</p>
    </article>
  );
}

function TimelineList({ items }) {
  return (
    <div className="timeline">
      {items.map((item) => (
        <article key={item.title} className="timeline-item panel reveal">
          <div className="timeline-head">
            <div>
              <span className="timeline-date">{item.date}</span>
              <h3>{item.title}</h3>
            </div>
            {item.meta && <span className="timeline-meta">{item.meta}</span>}
          </div>
          <p>{item.body}</p>
          {item.highlights && (
            <ul className="timeline-points">
              {item.highlights.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
          )}
          {item.tags && (
            <div className="mini-chips">
              {item.tags.map((tag) => (
                <span key={tag}>{tag}</span>
              ))}
            </div>
          )}
        </article>
      ))}
    </div>
  );
}

function CaseStudyGrid({ items, labels }) {
  return (
    <div className="case-study-grid">
      {items.map((item) => (
        <article key={item.title} className="case-card panel reveal">
          {item.media && (
            <div className="case-media">
              {item.media.type === "video" ? (
                <video
                  className="case-video"
                  controls
                  preload="metadata"
                  poster={item.media.poster}
                >
                  <source src={item.media.src} type="video/mp4" />
                </video>
              ) : (
                <img
                  className="case-image"
                  src={item.media.src}
                  alt={item.media.alt ?? item.title}
                />
              )}
            </div>
          )}
          <div className="case-head">
            <div>
              <span className="project-topline">{item.date}</span>
              <h3>{item.title}</h3>
            </div>
            <div className="case-badges">
              <span>{item.type}</span>
              <span>{item.role}</span>
            </div>
          </div>

          <p className="case-summary">{item.body}</p>

          <div className="case-strip">
            {item.stats.map((stat) => (
              <span key={stat}>{stat}</span>
            ))}
          </div>

          <div className="case-layout">
            <div className="case-block">
              <p className="case-label">{labels.challenge}</p>
              <p>{item.challenge}</p>
            </div>
            <div className="case-block">
              <p className="case-label">{labels.approach}</p>
              <ul className="case-list">
                {item.approach.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </div>
            <div className="case-block">
              <p className="case-label">{labels.outcome}</p>
              <ul className="case-list">
                {item.outcome.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </div>
          </div>
        </article>
      ))}
    </div>
  );
}

function PageHero({ eyebrow, title, text }) {
  return (
    <section className="page-hero panel reveal">
      <p className="eyebrow">{eyebrow}</p>
      <h1 className="page-title">{title}</h1>
      <p className="page-text">{text}</p>
    </section>
  );
}

function StatGrid({ items }) {
  return (
    <div className="info-grid stats-grid">
      {items.map((item) => (
        <article key={item.label} className="stat-card panel reveal">
          <div className="stat-value-line">
            <span className="stat-value">{item.value}</span>
            {item.suffix && <span className="stat-suffix">{item.suffix}</span>}
          </div>
          <p className="stat-label">{item.label}</p>
          {item.note && <p className="stat-note">{item.note}</p>}
        </article>
      ))}
    </div>
  );
}

function InsightGrid({ items }) {
  return (
    <div className="info-grid insight-grid">
      {items.map((item) => (
        <article key={item.title} className="insight-card panel reveal">
          <span className="project-topline">{item.eyebrow}</span>
          <h3>{item.title}</h3>
          <p>{item.body}</p>
          {item.chips && (
            <div className="mini-chips">
              {item.chips.map((chip) => (
                <span key={chip}>{chip}</span>
              ))}
            </div>
          )}
        </article>
      ))}
    </div>
  );
}

function CapabilityBars({ items, title, eyebrow }) {
  return (
    <section className="section">
      <div className="section-head reveal">
        <p className="eyebrow">{eyebrow}</p>
        <h2>{title}</h2>
      </div>
      <div className="panel capability-panel reveal">
        {items.map((item) => (
          <div key={item.label} className="capability-row">
            <div className="capability-copy">
              <strong>{item.label}</strong>
              <span>{item.note}</span>
            </div>
            <div className="capability-bar">
              <span style={{ width: `${item.level}%` }} />
            </div>
            <span className="capability-score">{item.level}</span>
          </div>
        ))}
      </div>
    </section>
  );
}

function RoutePreview({ type, resume }) {
  if (type === "education") {
    const stats = resume.education.summaryStats.slice(0, 2);
    const clusters = resume.education.courseClusters.slice(0, 2);

    return (
      <div className="route-preview route-preview-rich">
        <div className="route-preview-stats">
          {stats.map((item) => (
            <div key={item.label} className="route-preview-stat">
              <strong>
                {item.value}
                {item.suffix ?? ""}
              </strong>
              <span>{item.label}</span>
            </div>
          ))}
        </div>
        <div className="route-preview-list">
          {clusters.map((item) => (
            <span key={item.title}>{item.title}</span>
          ))}
        </div>
      </div>
    );
  }

  if (type === "experience") {
    const stats = resume.experience.summaryStats.slice(0, 2);
    const roles = [
      resume.experience.internships[0]?.title,
      resume.experience.work[0]?.title
    ].filter(Boolean);

    return (
      <div className="route-preview route-preview-rich">
        <div className="route-preview-stats">
          {stats.map((item) => (
            <div key={item.label} className="route-preview-stat">
              <strong>
                {item.value}
                {item.suffix ?? ""}
              </strong>
              <span>{item.label}</span>
            </div>
          ))}
        </div>
        <div className="route-preview-list">
          {roles.map((item) => (
            <span key={item}>{item}</span>
          ))}
        </div>
      </div>
    );
  }

  if (type === "projects") {
    const stats = resume.projects.summaryStats.slice(0, 2);
    const themes = resume.projects.themes.slice(0, 2);

    return (
      <div className="route-preview route-preview-rich">
        <div className="route-preview-stats">
          {stats.map((item) => (
            <div key={item.label} className="route-preview-stat">
              <strong>
                {item.value}
                {item.suffix ?? ""}
              </strong>
              <span>{item.label}</span>
            </div>
          ))}
        </div>
        <div className="route-preview-list">
          {themes.map((item) => (
            <span key={item.title}>{item.title}</span>
          ))}
        </div>
      </div>
    );
  }

  return null;
}

function Layout({ config, language, onLanguageChange }) {
  useReveal();
  const location = useLocation();

  return (
    <>
      <div className="bg-orb bg-orb-a" />
      <div className="bg-orb bg-orb-b" />
      <div className="bg-grid" />

      <header className="site-header">
        <NavLink className="brand" to="/">
          BICHENGYU.exe
        </NavLink>
        <div className="header-actions">
          <nav className="nav">
            {config.navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  isActive ? "nav-link active" : "nav-link"
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>
          <div className="lang-switch" aria-label="Language switch">
            <button
              type="button"
              className={
                language === "zh" ? "lang-button active" : "lang-button"
              }
              onClick={() => onLanguageChange("zh")}
            >
              {config.languageToggle.zh}
            </button>
            <button
              type="button"
              className={
                language === "en" ? "lang-button active" : "lang-button"
              }
              onClick={() => onLanguageChange("en")}
            >
              {config.languageToggle.en}
            </button>
          </div>
        </div>
      </header>

      <main>
        <div key={location.pathname} className="page-transition">
          <Outlet />
        </div>
      </main>

      <footer className="site-footer">
        <p>{config.meta.footer}</p>
      </footer>
    </>
  );
}

function HomePage({ resume, config, avatarAlt }) {
  const hero = {
    eyebrow: config.home.eyebrow,
    title: `Hi,\n I'm ${resume.profile.name}`,
    text: resume.profile.summary,
    tags: resume.profile.tags,
    primaryCta: config.home.primaryCta,
    secondaryCta: config.home.secondaryCta,
    statusBottomLabel: config.home.statusLabel,
    statusBottomValue: resume.profile.location
  };
  const { overview, highlights } = config.home;

  return (
    <>
      <section className="hero panel">
        <div className="hero-copy reveal">
          <p className="eyebrow">{hero.eyebrow}</p>
          <h1 className="hero-title">{hero.title}</h1>
          <p className="hero-text">{hero.text}</p>

          <div className="hero-tags">
            {hero.tags.map((tag) => (
              <span key={tag}>{tag}</span>
            ))}
          </div>

          <div className="hero-actions">
            <NavLink className="button button-primary" to="/projects">
              {hero.primaryCta}
            </NavLink>
            <NavLink className="button button-secondary" to="/experience">
              {hero.secondaryCta}
            </NavLink>
          </div>
        </div>

        <div className="hero-visual reveal">
          <div className="avatar-shell">
            <img src={avatar} alt={avatarAlt} className="avatar" />
            <div className="avatar-ring" />
          </div>

          <div className="status-card status-card-bottom">
            <span className="status-label">{hero.statusBottomLabel}</span>
            <strong>{hero.statusBottomValue}</strong>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="section-head reveal">
          <p className="eyebrow">{overview.eyebrow}</p>
          <h2>{overview.title}</h2>
          <p>{overview.text}</p>
        </div>

        <div className="route-grid">
          {overview.routes.map((route) => (
            <NavLink
              key={route.to}
              className="route-card panel reveal"
              to={route.to}
            >
              <span className="project-topline">{route.eyebrow}</span>
              <h3>{route.title}</h3>
              <p>{route.text}</p>
              <RoutePreview type={route.preview} resume={resume} />
            </NavLink>
          ))}
        </div>
      </section>

      <section className="section">
        <div className="section-head reveal">
          <p className="eyebrow">{highlights.eyebrow}</p>
          <h2>{highlights.title}</h2>
        </div>
        <div className="metrics-grid">
          {resume.highlights.metrics.map((metric) => (
            <Counter key={metric.label} {...metric} />
          ))}
        </div>

        <div className="skills-panel panel reveal">
          <div>
            <p className="eyebrow">{highlights.skillMatrixEyebrow}</p>
            <h3>{highlights.skillMatrixTitle}</h3>
          </div>
          <div className="skill-chips">
            {resume.highlights.skills.map((skill) => (
              <span key={skill}>{skill}</span>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

function EducationPage({ page, ui }) {
  return (
    <>
      <PageHero {...ui.hero} />
      <section className="section">
        <StatGrid items={page.summaryStats} />
      </section>
      <section className="section">
        <TimelineList items={page.timeline} />
      </section>
      <section className="section">
        <InsightGrid items={page.insights} />
      </section>
      <section className="section">
        <InsightGrid items={page.courseClusters} />
      </section>
      <CapabilityBars
        eyebrow={ui.capabilities.eyebrow}
        title={ui.capabilities.title}
        items={page.capabilities}
      />
    </>
  );
}

function ExperiencePage({ page, ui }) {
  return (
    <>
      <PageHero {...ui.hero} />
      <section className="section">
        <StatGrid items={page.summaryStats} />
      </section>
      <CapabilityBars
        eyebrow={ui.capabilities.eyebrow}
        title={ui.capabilities.title}
        items={page.capabilities}
      />
      <section className="section split-section">
        <div className="section-head reveal">
          <p className="eyebrow">{ui.internshipsTitle.eyebrow}</p>
          <h2>{ui.internshipsTitle.title}</h2>
        </div>
        <TimelineList items={page.internships} />
      </section>
      <section className="section split-section">
        <div className="section-head reveal">
          <p className="eyebrow">{ui.workTitle.eyebrow}</p>
          <h2>{ui.workTitle.title}</h2>
        </div>
        <TimelineList items={page.work} />
      </section>
    </>
  );
}

function ProjectsPage({ page, ui }) {
  return (
    <>
      <PageHero {...ui.hero} />
      <section className="section">
        <StatGrid items={page.summaryStats} />
      </section>
      <section className="section">
        <InsightGrid items={page.themes} />
      </section>
      <section className="section">
        <CaseStudyGrid items={page.items} labels={ui.labels} />
      </section>
    </>
  );
}

function ContactPage({ page, ui }) {
  return (
    <>
      <PageHero {...ui.hero} />
      <section className="section">
        <div className="contact-panel panel reveal">
          <div>
            <p className="eyebrow">{ui.panel.eyebrow}</p>
            <h2>{ui.panel.title}</h2>
            <p>{ui.panel.text}</p>
          </div>
          <div className="contact-list">
            <a href={page.phoneHref}>{page.phoneLabel}</a>
            <a href={page.emailHref}>{page.emailLabel}</a>
            <span>{page.location}</span>
          </div>
        </div>
      </section>
    </>
  );
}

export default function App() {
  const [language, setLanguage] = useState(() => {
    if (typeof window === "undefined") {
      return defaultLanguage;
    }

    return window.localStorage.getItem(languageStorageKey) ?? defaultLanguage;
  });

  const resume = useMemo(() => getResumeData(language), [language]);
  const config = useMemo(() => getSiteConfig(language), [language]);

  useEffect(() => {
    window.localStorage.setItem(languageStorageKey, language);
  }, [language]);

  useEffect(() => {
    document.documentElement.lang = config.meta.locale;
    document.title = config.meta.siteTitle;
  }, [config]);

  return (
    <Routes>
      <Route
        element={
          <Layout
            config={config}
            language={language}
            onLanguageChange={setLanguage}
          />
        }
      >
        <Route
          path="/"
          element={
            <HomePage resume={resume} config={config} avatarAlt={config.meta.avatarAlt} />
          }
        />
        <Route
          path="/education"
          element={<EducationPage page={resume.education} ui={config.pages.education} />}
        />
        <Route
          path="/experience"
          element={<ExperiencePage page={resume.experience} ui={config.pages.experience} />}
        />
        <Route
          path="/projects"
          element={<ProjectsPage page={resume.projects} ui={config.pages.projects} />}
        />
        <Route
          path="/contact"
          element={<ContactPage page={resume.contact} ui={config.pages.contact} />}
        />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Route>
    </Routes>
  );
}
