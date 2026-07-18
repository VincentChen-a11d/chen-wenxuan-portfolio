"use client";

import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
} from "framer-motion";
import {
  ArrowDown,
  ArrowRight,
  ArrowUp,
  ArrowUpRight,
  BookOpen,
  Bot,
  CirclePlay,
  Clapperboard,
  Code2,
  FileText,
  Mail,
  Menu,
  MessageSquareText,
  Moon,
  Sparkles,
  Sun,
  TrendingUp,
  X,
  type LucideIcon,
} from "lucide-react";
import { useEffect, useState } from "react";
import {
  type IconName,
  type Language,
  siteContent,
} from "../data/site-content";

type Theme = "light" | "dark";

// 内容文件只保存图标名称；这里将名称映射为可渲染的 Lucide 图标。
const iconMap: Record<IconName, LucideIcon> = {
  bot: Bot,
  prompt: MessageSquareText,
  video: Clapperboard,
  code: Code2,
  sparkles: Sparkles,
  play: CirclePlay,
  book: BookOpen,
  trend: TrendingUp,
};

function Reveal({
  children,
  className = "",
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.div
      className={className}
      initial={reduceMotion ? false : { opacity: 0, y: 28 }}
      whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.18 }}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

function SectionKicker({ index, eyebrow }: { index: string; eyebrow: string }) {
  return (
    <Reveal className="section-kicker">
      <span>{index}</span>
      <p>{eyebrow}</p>
    </Reveal>
  );
}

export function PortfolioSite() {
  const [language, setLanguage] = useState<Language>("zh");
  const [theme, setTheme] = useState<Theme>("light");
  const [menuOpen, setMenuOpen] = useState(false);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, {
    stiffness: 160,
    damping: 28,
    restDelta: 0.001,
  });
  const copy = siteContent[language];

  const navItems = [
    { href: "#about", label: copy.nav.about },
    { href: "#skills", label: copy.nav.skills },
    { href: "#work", label: copy.nav.work },
    { href: "#journey", label: copy.nav.journey },
  ];

  useEffect(() => {
    const frame = window.requestAnimationFrame(() => {
      const current = document.documentElement.dataset.theme;
      setTheme(current === "dark" ? "dark" : "light");
    });

    return () => window.cancelAnimationFrame(frame);
  }, []);

  useEffect(() => {
    document.documentElement.lang = language === "zh" ? "zh-CN" : "en";
  }, [language]);

  useEffect(() => {
    function handleEscape(event: KeyboardEvent) {
      if (event.key === "Escape") setMenuOpen(false);
    }

    window.addEventListener("keydown", handleEscape);
    return () => window.removeEventListener("keydown", handleEscape);
  }, []);

  function toggleTheme() {
    const nextTheme = theme === "light" ? "dark" : "light";
    setTheme(nextTheme);
    document.documentElement.dataset.theme = nextTheme;
    localStorage.setItem("cwx-theme", nextTheme);
  }

  function closeMenu() {
    setMenuOpen(false);
  }

  return (
    <div className="site-shell">
      <a className="skip-link" href="#main-content">
        {language === "zh" ? "跳到主要内容" : "Skip to content"}
      </a>
      <motion.div className="scroll-progress" style={{ scaleX: progress }} />

      <header className="site-header">
        <nav
          className="nav-wrap"
          aria-label={language === "zh" ? "主导航" : "Main navigation"}
        >
          <a
            className="brand"
            href="#top"
            onClick={closeMenu}
            aria-label={language === "zh" ? "陈文轩首页" : "Wenxuan Chen home"}
          >
            <span className="brand-mark">文</span>
            <span className="brand-name">
              <strong>{language === "zh" ? "陈文轩" : "Wenxuan"}</strong>
              <small>{language === "zh" ? "数字花园" : "Digital garden"}</small>
            </span>
          </a>

          <div className="desktop-nav">
            {navItems.map((item) => (
              <a href={item.href} key={item.href}>
                {item.label}
              </a>
            ))}
            <a className="nav-contact" href="#contact">
              {copy.nav.contact}
              <ArrowRight size={15} aria-hidden="true" />
            </a>
          </div>

          <div className="nav-controls">
            <button
              className="language-button"
              type="button"
              onClick={() => setLanguage(language === "zh" ? "en" : "zh")}
              aria-label={copy.controls.language}
            >
              {language === "zh" ? "EN" : "中"}
            </button>
            <button
              className="icon-button"
              type="button"
              onClick={toggleTheme}
              aria-label={copy.controls.theme}
            >
              {theme === "light" ? <Moon size={18} /> : <Sun size={18} />}
            </button>
            <button
              className="icon-button menu-button"
              type="button"
              onClick={() => setMenuOpen(!menuOpen)}
              aria-expanded={menuOpen}
              aria-controls="mobile-navigation"
              aria-label={menuOpen ? copy.controls.closeMenu : copy.controls.openMenu}
            >
              {menuOpen ? <X size={19} /> : <Menu size={19} />}
            </button>
          </div>
        </nav>

        <AnimatePresence>
          {menuOpen && (
            <motion.div
              id="mobile-navigation"
              className="mobile-nav"
              initial={{ opacity: 0, y: -12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.2 }}
            >
              {navItems.map((item) => (
                <a href={item.href} key={item.href} onClick={closeMenu}>
                  {item.label}
                </a>
              ))}
              <a href="#contact" onClick={closeMenu}>
                {copy.nav.contact}
              </a>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      <main id="main-content">
        <section className="hero" id="top" aria-labelledby="hero-title">
          <div className="hero-glow hero-glow-one" aria-hidden="true" />
          <div className="hero-glow hero-glow-two" aria-hidden="true" />
          <div className="hero-grid container">
            <motion.div
              className="hero-copy"
              initial={reduceMotion ? false : { opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="status-pill">
                <span />
                {copy.hero.status}
              </div>
              <p className="eyebrow">{copy.hero.eyebrow}</p>
              <h1
                id="hero-title"
                aria-label={`${copy.hero.titleBefore.replace("\n", " ")} ${copy.hero.titleAccent}`}
              >
                {copy.hero.titleBefore.split("\n").map((line) => (
                  <span key={line}>{line}</span>
                ))}
                <em>{copy.hero.titleAccent}</em>
              </h1>
              <p className="hero-description">{copy.hero.description}</p>
              <div className="hero-actions">
                <a className="button button-primary" href="#work">
                  {copy.hero.primary}
                  <ArrowRight size={18} aria-hidden="true" />
                </a>
                <a
                  className="button button-secondary"
                  href="mailto:honorapple418@gmail.com"
                >
                  <Mail size={17} aria-hidden="true" />
                  {copy.hero.secondary}
                </a>
              </div>
            </motion.div>

            <motion.div
              className="hero-visual"
              initial={reduceMotion ? false : { opacity: 0, scale: 0.94, rotate: 2 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              transition={{
                duration: 1,
                delay: 0.15,
                ease: [0.22, 1, 0.36, 1],
              }}
              aria-label={copy.hero.cardTitle}
            >
              <div className="visual-orbit" aria-hidden="true">
                <span className="orbit-dot dot-one" />
                <span className="orbit-dot dot-two" />
                <span className="orbit-word word-one">THINK</span>
                <span className="orbit-word word-two">MAKE</span>
                <span className="orbit-word word-three">SHARE</span>
              </div>
              <div className="monogram-card">
                <div className="portrait-frame">
                  {/* 托管环境不提供 Next 图片优化接口，直接加载已压缩的 WebP 可避免破图。 */}
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    className="portrait-image"
                    src="/images/wenxuan-portrait.webp"
                    alt={language === "zh" ? "陈文轩的个人头像" : "Portrait of Wenxuan Chen"}
                    width="1000"
                    height="1000"
                    loading="eager"
                    decoding="async"
                    fetchPriority="high"
                  />
                  <span aria-hidden="true">CWX / 2026</span>
                </div>
                <div className="focus-card">
                  <small>{copy.hero.cardLabel}</small>
                  <strong>{copy.hero.cardTitle}</strong>
                  <p>{copy.hero.cardMeta}</p>
                </div>
              </div>
            </motion.div>
          </div>
          <a className="scroll-cue" href="#about">
            <ArrowDown size={16} aria-hidden="true" />
            {copy.hero.scroll}
          </a>
        </section>

        <div className="ticker" aria-hidden="true">
          <div className="ticker-track">
            {[...copy.ticker, ...copy.ticker].map((item, index) => (
              <span key={`${item}-${index}`}>
                {item}
                <i />
              </span>
            ))}
          </div>
        </div>

        <section className="about section" id="about" aria-labelledby="about-title">
          <div className="container">
            <SectionKicker index={copy.about.index} eyebrow={copy.about.eyebrow} />
            <div className="about-grid">
              <Reveal>
                <h2 id="about-title">
                  {copy.about.title.split("\n").map((line) => (
                    <span key={line}>{line}</span>
                  ))}
                </h2>
              </Reveal>
              <div className="about-copy">
                <Reveal>
                  <p className="about-lead">{copy.about.lead}</p>
                </Reveal>
                <Reveal delay={0.08}>
                  <p>{copy.about.body}</p>
                </Reveal>
              </div>
            </div>
            <div className="value-grid">
              {copy.about.values.map((value, index) => (
                <Reveal key={value.number} delay={index * 0.08}>
                  <article className="value-card">
                    <span>{value.number}</span>
                    <h3>{value.title}</h3>
                    <p>{value.body}</p>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section className="skills section" id="skills" aria-labelledby="skills-title">
          <div className="container">
            <SectionKicker index={copy.skills.index} eyebrow={copy.skills.eyebrow} />
            <div className="section-heading-grid">
              <Reveal>
                <h2 id="skills-title">
                  {copy.skills.title.split("\n").map((line) => (
                    <span key={line}>{line}</span>
                  ))}
                </h2>
              </Reveal>
              <Reveal delay={0.08}>
                <p>{copy.skills.intro}</p>
              </Reveal>
            </div>
            <div className="skill-grid">
              {copy.skills.items.map((skill, index) => {
                const Icon = iconMap[skill.icon];
                return (
                  <Reveal key={skill.number} delay={(index % 2) * 0.08}>
                    <article className="skill-card">
                      <div className="skill-card-top">
                        <span>{skill.number}</span>
                        <Icon size={22} strokeWidth={1.7} aria-hidden="true" />
                      </div>
                      <p className="skill-subtitle">{skill.subtitle}</p>
                      <h3>{skill.title}</h3>
                      <p className="skill-body">{skill.body}</p>
                      <ul className="tag-list" aria-label={language === "zh" ? "相关能力" : "Related skills"}>
                        {skill.tags.map((tag) => (
                          <li key={tag}>{tag}</li>
                        ))}
                      </ul>
                    </article>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </section>

        <section className="work section" id="work" aria-labelledby="work-title">
          <div className="container">
            <SectionKicker index={copy.work.index} eyebrow={copy.work.eyebrow} />
            <div className="section-heading-grid work-heading">
              <Reveal>
                <h2 id="work-title">
                  {copy.work.title.split("\n").map((line) => (
                    <span key={line}>{line}</span>
                  ))}
                </h2>
              </Reveal>
              <Reveal delay={0.08}>
                <p>{copy.work.intro}</p>
              </Reveal>
            </div>
            <Reveal>
              <p className="placeholder-note" role="note">
                {copy.work.placeholderNote}
              </p>
            </Reveal>
            <div className="project-list">
              {copy.work.items.map((project, index) => {
                const Icon = iconMap[project.icon];
                return (
                  <Reveal key={project.number} delay={index * 0.06}>
                    <article className="project-card">
                      <div
                        className={`project-visual project-visual-${project.accent}`}
                        aria-hidden="true"
                      >
                        <div className="project-visual-top">
                          <span>{project.number}</span>
                          <Icon size={25} strokeWidth={1.6} />
                        </div>
                        <strong>{project.mark}</strong>
                        <em>{project.englishTitle}</em>
                        <div className="project-orbit" />
                      </div>
                      <div className="project-content">
                        <p className="project-status">{project.status}</p>
                        <h3>{project.title}</h3>
                        <p className="project-body">{project.body}</p>
                        <ul className="tag-list" aria-label={language === "zh" ? "项目标签" : "Project tags"}>
                          {project.tags.map((tag) => (
                            <li key={tag}>{tag}</li>
                          ))}
                        </ul>
                        {project.resources?.length ? (
                          <ul
                            className="resource-list"
                            aria-label={language === "zh" ? "可阅读的 PDF 资料" : "Available PDF resources"}
                          >
                            {project.resources.map((resource) => (
                              <li key={resource.href}>
                                <a
                                  href={resource.href}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  aria-label={`${resource.title}（${
                                    language === "zh" ? "在新页面打开 PDF" : "open PDF in a new tab"
                                  }）`}
                                >
                                  <span className="resource-icon" aria-hidden="true">
                                    <FileText size={19} strokeWidth={1.7} />
                                  </span>
                                  <span className="resource-copy">
                                    <span className="resource-subject">{resource.subject}</span>
                                    <strong>{resource.title}</strong>
                                    <span className="resource-meta">{resource.meta}</span>
                                  </span>
                                  <span className="resource-action" aria-hidden="true">
                                    {language === "zh" ? "阅读" : "OPEN"}
                                    <ArrowUpRight size={15} />
                                  </span>
                                </a>
                              </li>
                            ))}
                          </ul>
                        ) : (
                          <div className="project-placeholder">
                            <span>{project.placeholder}</span>
                            <ArrowUpRight size={16} aria-hidden="true" />
                          </div>
                        )}
                      </div>
                    </article>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </section>

        <section
          className="journey section"
          id="journey"
          aria-labelledby="journey-title"
        >
          <div className="container">
            <SectionKicker index={copy.journey.index} eyebrow={copy.journey.eyebrow} />
            <div className="section-heading-grid journey-heading">
              <Reveal>
                <h2 id="journey-title">
                  {copy.journey.title.split("\n").map((line) => (
                    <span key={line}>{line}</span>
                  ))}
                </h2>
              </Reveal>
              <Reveal delay={0.08}>
                <div>
                  <p>{copy.journey.intro}</p>
                  <p className="timeline-note">{copy.journey.placeholderNote}</p>
                </div>
              </Reveal>
            </div>
            <ol className="timeline-list">
              {copy.journey.items.map((item, index) => (
                <Reveal key={item.year} delay={index * 0.08}>
                  <li className="timeline-item">
                    <div className="timeline-year">{item.year}</div>
                    <div className="timeline-axis" aria-hidden="true">
                      <span />
                    </div>
                    <div className="timeline-content">
                      <small>{item.label}</small>
                      <h3>{item.title}</h3>
                      <p>{item.body}</p>
                    </div>
                  </li>
                </Reveal>
              ))}
            </ol>
          </div>
        </section>

        <section className="stats-section" aria-labelledby="stats-title">
          <div className="container">
            <Reveal>
              <p className="stats-eyebrow">{copy.stats.eyebrow}</p>
              <h2 id="stats-title">{copy.stats.title}</h2>
            </Reveal>
            <div className="stats-grid">
              {copy.stats.items.map((stat, index) => (
                <Reveal key={stat.label} delay={index * 0.07}>
                  <article className="stat-card">
                    <strong>{stat.value}</strong>
                    <h3>{stat.label}</h3>
                    <p>{stat.detail}</p>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section className="contact section" id="contact" aria-labelledby="contact-title">
          <div className="container">
            <div className="contact-panel">
              <SectionKicker index={copy.contact.index} eyebrow={copy.contact.eyebrow} />
              <div className="contact-grid">
                <Reveal>
                  <h2 id="contact-title">
                    {copy.contact.title.split("\n").map((line) => (
                      <span key={line}>{line}</span>
                    ))}
                  </h2>
                </Reveal>
                <Reveal delay={0.08} className="contact-copy">
                  <p>{copy.contact.body}</p>
                  <a className="contact-button" href="mailto:honorapple418@gmail.com">
                    {copy.contact.button}
                    <ArrowUpRight size={20} aria-hidden="true" />
                  </a>
                </Reveal>
              </div>
              <div className="contact-meta">
                <div>
                  <small>{copy.contact.emailLabel}</small>
                  <a href="mailto:honorapple418@gmail.com">honorapple418@gmail.com</a>
                </div>
                <div className="social-account">
                  <small>{copy.contact.socialLabel}</small>
                  <a
                    href="https://x.com/che58712"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={language === "zh" ? "在 X 查看 @che58712" : "View @che58712 on X"}
                  >
                    <span className="x-mark" aria-hidden="true">X</span>
                    <span>@che58712</span>
                    <ArrowUpRight size={17} aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="container footer-grid">
          <div>
            <strong>{language === "zh" ? "陈文轩" : "Wenxuan Chen"}</strong>
            <p>{copy.footer.note}</p>
          </div>
          <p>© 2026 WENXUAN CHEN</p>
          <a href="#top">
            {copy.footer.backToTop}
            <ArrowUp size={15} aria-hidden="true" />
          </a>
        </div>
      </footer>
    </div>
  );
}
