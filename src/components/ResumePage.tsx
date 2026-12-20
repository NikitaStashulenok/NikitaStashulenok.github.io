"use client";

import { useEffect, useState } from "react";
import {
  ArrowUpRight,
  Briefcase,
  Check,
  Code2,
  Copy,
  Download,
  Github,
  Globe,
  GraduationCap,
  Layers,
  Linkedin,
  Mail,
  MapPin,
  Moon,
  Send,
  Sparkles,
  Sun,
} from "lucide-react";
import {
  EDUCATION,
  EXPERIENCE,
  PROFILE_CONFIG,
  PROJECTS,
  SKILL_GROUPS,
  UI_COPY,
  type Locale,
  type SkillCategoryId,
} from "@/data/resume";

type SkillFilter = "all" | SkillCategoryId;

export function ResumePage() {
  const [locale, setLocale] = useState<Locale>("en");
  const [theme, setTheme] = useState<"dark" | "light">("dark");
  const [copied, setCopied] = useState(false);
  const [skillFilter, setSkillFilter] = useState<SkillFilter>("all");

  useEffect(() => {
    try {
      const savedLocale = localStorage.getItem("cv-locale");
      if (savedLocale === "en" || savedLocale === "ru") {
        setLocale(savedLocale);
        document.documentElement.lang = savedLocale;
      }
      const savedTheme = document.documentElement.getAttribute("data-theme");
      if (savedTheme === "light" || savedTheme === "dark") {
        setTheme(savedTheme);
      }
    } catch {
      // Ignore storage access errors
    }
  }, []);

  const toggleLocale = (next: Locale) => {
    setLocale(next);
    document.documentElement.lang = next;
    try {
      localStorage.setItem("cv-locale", next);
    } catch {
      // Ignore storage errors
    }
  };

  const toggleTheme = () => {
    const next = theme === "dark" ? "light" : "dark";
    setTheme(next);
    document.documentElement.setAttribute("data-theme", next);
    try {
      localStorage.setItem("cv-theme", next);
    } catch {
      // Ignore storage errors
    }
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE_CONFIG.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${PROFILE_CONFIG.email}`;
    }
  };

  const handlePrint = () => {
    window.print();
  };

  const copy = UI_COPY[locale];
  const visibleSkillGroups =
    skillFilter === "all"
      ? SKILL_GROUPS
      : SKILL_GROUPS.filter((g) => g.id === skillFilter);

  return (
    <div className="ambient-bg min-h-screen">
      {/* Top Sticky Navigation */}
      <header
        className="no-print sticky top-0 z-40 border-b backdrop-blur-md"
        style={{
          backgroundColor: "var(--nav-bg)",
          borderColor: "var(--border)",
        }}
      >
        <div className="mx-auto flex max-w-5xl items-center justify-between gap-4 px-5 py-3.5 sm:px-8">
          <a
            href="#top"
            className="flex items-center gap-2.5 text-sm font-semibold tracking-tight transition-opacity hover:opacity-85"
          >
            <span
              className="font-mono-code flex h-7 w-7 items-center justify-center rounded-md text-xs font-bold"
              style={{
                backgroundColor: "var(--accent-soft)",
                border: "1px solid var(--accent-border)",
                color: "var(--accent-text)",
              }}
            >
              NS
            </span>
            <span className="font-mono-code hidden text-xs sm:inline" style={{ color: "var(--text-secondary)" }}>
              {PROFILE_CONFIG.domain}
            </span>
          </a>

          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-6 text-sm md:flex"
            style={{ color: "var(--text-secondary)" }}
          >
            <a href="#experience" className="transition-colors hover:text-[var(--text)]">
              {copy.nav.experience}
            </a>
            <a href="#skills" className="transition-colors hover:text-[var(--text)]">
              {copy.nav.skills}
            </a>
            <a href="#projects" className="transition-colors hover:text-[var(--text)]">
              {copy.nav.projects}
            </a>
            <a href="#education" className="transition-colors hover:text-[var(--text)]">
              {copy.nav.education}
            </a>
          </nav>

          <div className="flex items-center gap-2">
            {/* Language Switcher */}
            <div
              className="font-mono-code flex items-center rounded-lg p-0.5 text-xs"
              style={{
                backgroundColor: "var(--bg-subtle)",
                border: "1px solid var(--border)",
              }}
              role="group"
              aria-label="Language switcher"
            >
              <button
                type="button"
                onClick={() => toggleLocale("en")}
                className="cursor-pointer rounded-md px-2 py-1 font-medium transition-colors"
                style={
                  locale === "en"
                    ? {
                        backgroundColor: "var(--bg-elevated)",
                        color: "var(--text)",
                        boxShadow: "0 1px 2px rgba(0,0,0,0.12)",
                      }
                    : { color: "var(--text-muted)" }
                }
              >
                EN
              </button>
              <button
                type="button"
                onClick={() => toggleLocale("ru")}
                className="cursor-pointer rounded-md px-2 py-1 font-medium transition-colors"
                style={
                  locale === "ru"
                    ? {
                        backgroundColor: "var(--bg-elevated)",
                        color: "var(--text)",
                        boxShadow: "0 1px 2px rgba(0,0,0,0.12)",
                      }
                    : { color: "var(--text-muted)" }
                }
              >
                RU
              </button>
            </div>

            {/* Theme Toggle */}
            <button
              type="button"
              onClick={toggleTheme}
              aria-label="Toggle theme"
              className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg transition-colors"
              style={{
                backgroundColor: "var(--bg-subtle)",
                border: "1px solid var(--border)",
                color: "var(--text-secondary)",
              }}
            >
              {theme === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>

            {/* Print / PDF Button */}
            <button
              type="button"
              onClick={handlePrint}
              className="flex h-8 cursor-pointer items-center gap-1.5 rounded-lg px-3 text-xs font-medium transition-opacity hover:opacity-90"
              style={{
                backgroundColor: "var(--accent)",
                color: "#ffffff",
              }}
            >
              <Download className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">{copy.actions.printPdf}</span>
            </button>
          </div>
        </div>
      </header>

      <main id="top" className="mx-auto max-w-5xl px-5 pb-20 pt-10 sm:px-8 sm:pt-14">
        {/* Hero Section */}
        <section className="pb-12">
          <div className="mb-5 flex flex-wrap items-center gap-3">
            <span
              className="inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-medium"
              style={{
                backgroundColor: "var(--accent-soft)",
                border: "1px solid var(--accent-border)",
                color: "var(--accent-text)",
              }}
            >
              <span
                className="h-2 w-2 rounded-full"
                style={{ backgroundColor: "var(--accent)" }}
              />
              {copy.statusBadge}
            </span>
            <span
              className="inline-flex items-center gap-1.5 text-xs"
              style={{ color: "var(--text-muted)" }}
            >
              <MapPin className="h-3.5 w-3.5" />
              {PROFILE_CONFIG.location[locale]}
            </span>
          </div>

          <div className="flex flex-col gap-3">
            <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
              <h1 className="text-3xl font-bold tracking-tight sm:text-5xl">
                {PROFILE_CONFIG.name[locale]}
              </h1>
              <span
                className="font-mono-code text-sm sm:text-base"
                style={{ color: "var(--text-muted)" }}
              >
                @{PROFILE_CONFIG.handle}
              </span>
            </div>

            <p
              className="font-mono-code text-sm font-medium sm:text-base"
              style={{ color: "var(--accent-text)" }}
            >
              {copy.subheadline}
            </p>

            <p
              className="mt-1 max-w-3xl text-base leading-relaxed sm:text-lg"
              style={{ color: "var(--text-secondary)" }}
            >
              {copy.summary}
            </p>
          </div>

          {/* Print-only Contact Line */}
          <div
            className="print-only mt-3 hidden text-xs"
            style={{ color: "var(--text-secondary)" }}
          >
            {PROFILE_CONFIG.email} · https://{PROFILE_CONFIG.domain} · {PROFILE_CONFIG.github}
          </div>

          {/* Action Bar */}
          <div className="no-print mt-7 flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={handleCopyEmail}
              className="inline-flex cursor-pointer items-center gap-2 rounded-lg px-4 py-2 text-sm font-medium transition-opacity hover:opacity-90"
              style={{
                backgroundColor: "var(--text)",
                color: "var(--bg)",
              }}
            >
              {copied ? (
                <>
                  <Check className="h-4 w-4" />
                  {copy.actions.copiedEmail}
                </>
              ) : (
                <>
                  <Copy className="h-4 w-4" />
                  {PROFILE_CONFIG.email}
                </>
              )}
            </button>

            <a
              href={PROFILE_CONFIG.github}
              target="_blank"
              rel="noreferrer"
              className="surface-card inline-flex items-center gap-2 rounded-lg px-3.5 py-2 text-sm font-medium"
              style={{ color: "var(--text)" }}
            >
              <Github className="h-4 w-4" />
              {copy.actions.github}
              <ArrowUpRight className="h-3.5 w-3.5 opacity-60" />
            </a>

            <a
              href={PROFILE_CONFIG.linkedin}
              target="_blank"
              rel="noreferrer"
              className="surface-card inline-flex items-center gap-2 rounded-lg px-3.5 py-2 text-sm font-medium"
              style={{ color: "var(--text)" }}
            >
              <Linkedin className="h-4 w-4" />
              {copy.actions.linkedin}
              <ArrowUpRight className="h-3.5 w-3.5 opacity-60" />
            </a>

            <a
              href={PROFILE_CONFIG.telegram}
              target="_blank"
              rel="noreferrer"
              className="surface-card inline-flex items-center gap-2 rounded-lg px-3.5 py-2 text-sm font-medium"
              style={{ color: "var(--text)" }}
            >
              <Send className="h-4 w-4" />
              {copy.actions.telegram}
              <ArrowUpRight className="h-3.5 w-3.5 opacity-60" />
            </a>
          </div>

          {/* 4-Column Highlights Strip */}
          <div className="mt-10 grid grid-cols-2 gap-3 lg:grid-cols-4">
            {copy.metrics.map((metric) => (
              <div
                key={metric.label}
                className="surface-card rounded-xl p-4"
              >
                <div
                  className="font-mono-code text-lg font-bold tracking-tight sm:text-xl"
                  style={{ color: "var(--accent-text)" }}
                >
                  {metric.value}
                </div>
                <div className="mt-1 text-sm font-medium">{metric.label}</div>
                <div
                  className="mt-0.5 text-xs leading-snug"
                  style={{ color: "var(--text-muted)" }}
                >
                  {metric.detail}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Experience Section */}
        <section
          id="experience"
          className="scroll-mt-20 border-t py-12"
          style={{ borderColor: "var(--border)" }}
        >
          <div className="mb-8 flex items-start justify-between gap-4">
            <div>
              <div
                className="font-mono-code mb-1.5 inline-flex items-center gap-1.5 text-xs font-medium uppercase tracking-wider"
                style={{ color: "var(--accent-text)" }}
              >
                <Briefcase className="h-3.5 w-3.5" />
                {copy.sections.experience}
              </div>
              <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
                {copy.sections.experience}
              </h2>
              <p
                className="mt-1.5 text-sm sm:text-base"
                style={{ color: "var(--text-secondary)" }}
              >
                {copy.sections.experienceSubtitle}
              </p>
            </div>
          </div>

          <div className="space-y-6">
            {EXPERIENCE.map((item) => (
              <article
                key={item.id}
                className="surface-card relative rounded-2xl p-6 sm:p-7"
              >
                <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-start">
                  <div>
                    <div className="flex flex-wrap items-center gap-2.5">
                      <h3 className="text-lg font-semibold tracking-tight sm:text-xl">
                        {item.role[locale]}
                      </h3>
                      {item.current && (
                        <span
                          className="font-mono-code rounded-full px-2.5 py-0.5 text-[11px] font-medium"
                          style={{
                            backgroundColor: "var(--accent-soft)",
                            border: "1px solid var(--accent-border)",
                            color: "var(--accent-text)",
                          }}
                        >
                          {copy.currentTag}
                        </span>
                      )}
                    </div>

                    <div className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-1 text-sm">
                      {item.companyUrl ? (
                        <a
                          href={item.companyUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1 font-medium transition-opacity hover:opacity-80"
                          style={{ color: "var(--accent-text)" }}
                        >
                          {item.company}
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </a>
                      ) : (
                        <span
                          className="font-medium"
                          style={{ color: "var(--text)" }}
                        >
                          {item.company}
                        </span>
                      )}
                      <span style={{ color: "var(--text-muted)" }}>·</span>
                      <span style={{ color: "var(--text-muted)" }}>
                        {item.location[locale]}
                      </span>
                    </div>
                  </div>

                  <div
                    className="font-mono-code shrink-0 text-xs font-medium sm:text-right sm:text-sm"
                    style={{ color: "var(--text-muted)" }}
                  >
                    {item.period[locale]}
                  </div>
                </div>

                <p
                  className="mt-4 text-sm leading-relaxed sm:text-[15px]"
                  style={{ color: "var(--text-secondary)" }}
                >
                  {item.summary[locale]}
                </p>

                <ul className="mt-4 space-y-2.5 text-sm leading-relaxed sm:text-[15px]">
                  {item.highlights[locale].map((bullet, idx) => (
                    <li
                      key={idx}
                      className="flex gap-3"
                      style={{ color: "var(--text-secondary)" }}
                    >
                      <span
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full"
                        style={{ backgroundColor: "var(--accent)" }}
                      />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-5 flex flex-wrap gap-1.5">
                  {item.stack.map((tech) => (
                    <span
                      key={tech}
                      className="font-mono-code rounded-md px-2.5 py-1 text-xs"
                      style={{
                        backgroundColor: "var(--chip-bg)",
                        border: "1px solid var(--border)",
                        color: "var(--text-secondary)",
                      }}
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Technical Skills Section */}
        <section
          id="skills"
          className="scroll-mt-20 border-t py-12"
          style={{ borderColor: "var(--border)" }}
        >
          <div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <div
                className="font-mono-code mb-1.5 inline-flex items-center gap-1.5 text-xs font-medium uppercase tracking-wider"
                style={{ color: "var(--accent-text)" }}
              >
                <Layers className="h-3.5 w-3.5" />
                {copy.sections.skills}
              </div>
              <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
                {copy.sections.skills}
              </h2>
              <p
                className="mt-1.5 text-sm sm:text-base"
                style={{ color: "var(--text-secondary)" }}
              >
                {copy.sections.skillsSubtitle}
              </p>
            </div>

            {/* Filter Pills */}
            <div className="no-print flex flex-wrap gap-1.5">
              {(
                ["all", "frontend", "state", "workflow", "backend"] as SkillFilter[]
              ).map((cat) => {
                const active = skillFilter === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setSkillFilter(cat)}
                    className="cursor-pointer rounded-lg px-3 py-1.5 text-xs font-medium transition-colors"
                    style={
                      active
                        ? {
                            backgroundColor: "var(--accent-soft)",
                            border: "1px solid var(--accent-border)",
                            color: "var(--accent-text)",
                          }
                        : {
                            backgroundColor: "var(--bg-elevated)",
                            border: "1px solid var(--border)",
                            color: "var(--text-secondary)",
                          }
                    }
                  >
                    {copy.skillFilters[cat]}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {visibleSkillGroups.map((group) => (
              <div
                key={group.id}
                className="surface-card rounded-2xl p-5 sm:p-6"
              >
                <h3 className="text-base font-semibold tracking-tight">
                  {group.title[locale]}
                </h3>

                <div className="mt-4 flex flex-wrap gap-2">
                  {group.primary.map((skill) => (
                    <span
                      key={skill}
                      className="font-mono-code rounded-md px-2.5 py-1 text-xs font-medium"
                      style={{
                        backgroundColor: "var(--chip-primary-bg)",
                        border: "1px solid var(--chip-primary-border)",
                        color: "var(--chip-primary-text)",
                      }}
                    >
                      {skill}
                    </span>
                  ))}
                  {group.secondary.map((skill) => (
                    <span
                      key={skill}
                      className="font-mono-code rounded-md px-2.5 py-1 text-xs"
                      style={{
                        backgroundColor: "var(--chip-bg)",
                        border: "1px solid var(--border)",
                        color: "var(--text-secondary)",
                      }}
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Featured Projects Section */}
        <section
          id="projects"
          className="scroll-mt-20 border-t py-12"
          style={{ borderColor: "var(--border)" }}
        >
          <div className="mb-8">
            <div
              className="font-mono-code mb-1.5 inline-flex items-center gap-1.5 text-xs font-medium uppercase tracking-wider"
              style={{ color: "var(--accent-text)" }}
            >
              <Code2 className="h-3.5 w-3.5" />
              {copy.sections.projects}
            </div>
            <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
              {copy.sections.projects}
            </h2>
            <p
              className="mt-1.5 text-sm sm:text-base"
              style={{ color: "var(--text-secondary)" }}
            >
              {copy.sections.projectsSubtitle}
            </p>
          </div>

          <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
            {PROJECTS.map((project, index) => (
              <article
                key={project.id}
                className={`surface-card flex flex-col justify-between rounded-2xl p-6 ${
                  index === 0 ? "lg:col-span-2" : ""
                }`}
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span
                      className="font-mono-code rounded-full px-2.5 py-0.5 text-[11px] font-medium"
                      style={{
                        backgroundColor: "var(--bg-subtle)",
                        border: "1px solid var(--border)",
                        color: "var(--text-secondary)",
                      }}
                    >
                      {project.badge[locale]}
                    </span>

                    {project.links && project.links.length > 0 && (
                      <div className="flex flex-wrap gap-2">
                        {project.links.map((link) => (
                          <a
                            key={link.url}
                            href={link.url}
                            target="_blank"
                            rel="noreferrer"
                            className="font-mono-code inline-flex items-center gap-1 text-xs font-medium transition-opacity hover:opacity-80"
                            style={{ color: "var(--accent-text)" }}
                          >
                            <Github className="h-3.5 w-3.5" />
                            {link.label}
                            <ArrowUpRight className="h-3 w-3" />
                          </a>
                        ))}
                      </div>
                    )}
                  </div>

                  <h3 className="mt-3 text-lg font-semibold tracking-tight sm:text-xl">
                    {project.title}
                  </h3>

                  <p
                    className="mt-2 text-sm leading-relaxed sm:text-[15px]"
                    style={{ color: "var(--text-secondary)" }}
                  >
                    {project.description[locale]}
                  </p>

                  <ul className="mt-4 space-y-2 text-sm leading-relaxed">
                    {project.highlights[locale].map((bullet, idx) => (
                      <li
                        key={idx}
                        className="flex gap-2.5"
                        style={{ color: "var(--text-secondary)" }}
                      >
                        <span
                          className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full"
                          style={{ backgroundColor: "var(--accent)" }}
                        />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-5 flex flex-wrap gap-1.5 pt-2">
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className="font-mono-code rounded-md px-2 py-0.5 text-xs"
                      style={{
                        backgroundColor: "var(--chip-bg)",
                        border: "1px solid var(--border)",
                        color: "var(--text-muted)",
                      }}
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Education & Languages Section */}
        <section
          id="education"
          className="scroll-mt-20 border-t py-12"
          style={{ borderColor: "var(--border)" }}
        >
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
            {/* Education */}
            <div className="lg:col-span-2">
              <div
                className="font-mono-code mb-1.5 inline-flex items-center gap-1.5 text-xs font-medium uppercase tracking-wider"
                style={{ color: "var(--accent-text)" }}
              >
                <GraduationCap className="h-3.5 w-3.5" />
                {copy.sections.education}
              </div>
              <h2 className="mb-5 text-2xl font-bold tracking-tight">
                {copy.sections.education}
              </h2>

              <div className="space-y-4">
                {EDUCATION.map((edu) => (
                  <div
                    key={edu.id}
                    className="surface-card rounded-2xl p-5"
                  >
                    <div className="flex flex-col justify-between gap-1 sm:flex-row sm:items-start">
                      <h3 className="font-semibold tracking-tight">
                        {edu.institution[locale]}
                      </h3>
                      <span
                        className="font-mono-code shrink-0 text-xs"
                        style={{ color: "var(--text-muted)" }}
                      >
                        {edu.period[locale]}
                      </span>
                    </div>
                    <p
                      className="mt-1.5 text-sm"
                      style={{ color: "var(--text-secondary)" }}
                    >
                      {edu.degree[locale]}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Languages */}
            <div>
              <div
                className="font-mono-code mb-1.5 inline-flex items-center gap-1.5 text-xs font-medium uppercase tracking-wider"
                style={{ color: "var(--accent-text)" }}
              >
                <Globe className="h-3.5 w-3.5" />
                {copy.sections.languages}
              </div>
              <h2 className="mb-5 text-2xl font-bold tracking-tight">
                {copy.sections.languages}
              </h2>

              <div className="space-y-4">
                {copy.languages.map((lang) => (
                  <div
                    key={lang.name}
                    className="surface-card rounded-2xl p-5"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-semibold">{lang.name}</span>
                      <span
                        className="font-mono-code rounded-md px-2 py-0.5 text-xs font-medium"
                        style={{
                          backgroundColor: "var(--accent-soft)",
                          color: "var(--accent-text)",
                        }}
                      >
                        {lang.level}
                      </span>
                    </div>
                    <p
                      className="mt-1.5 text-xs leading-relaxed"
                      style={{ color: "var(--text-secondary)" }}
                    >
                      {lang.note}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Contact CTA Footer */}
        <section
          className="no-print border-t pt-12"
          style={{ borderColor: "var(--border)" }}
        >
          <div className="surface-card rounded-2xl p-6 sm:p-8">
            <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
              <div className="max-w-xl">
                <div
                  className="font-mono-code mb-2 inline-flex items-center gap-1.5 text-xs font-medium"
                  style={{ color: "var(--accent-text)" }}
                >
                  <Sparkles className="h-3.5 w-3.5" />
                  {PROFILE_CONFIG.domain}
                </div>
                <h2 className="text-xl font-bold tracking-tight sm:text-2xl">
                  {copy.sections.contactTitle}
                </h2>
                <p
                  className="mt-2 text-sm leading-relaxed"
                  style={{ color: "var(--text-secondary)" }}
                >
                  {copy.sections.contactSubtitle}
                </p>
              </div>

              <div className="flex flex-wrap gap-2.5">
                <a
                  href={`mailto:${PROFILE_CONFIG.email}`}
                  className="inline-flex items-center gap-2 rounded-lg px-4 py-2.5 text-sm font-medium transition-opacity hover:opacity-90"
                  style={{
                    backgroundColor: "var(--accent)",
                    color: "#ffffff",
                  }}
                >
                  <Mail className="h-4 w-4" />
                  {PROFILE_CONFIG.email}
                </a>
                <a
                  href={PROFILE_CONFIG.github}
                  target="_blank"
                  rel="noreferrer"
                  className="surface-card inline-flex items-center gap-2 rounded-lg px-4 py-2.5 text-sm font-medium"
                >
                  <Github className="h-4 w-4" />
                  GitHub
                </a>
              </div>
            </div>
          </div>

          <footer
            className="mt-8 flex flex-col items-center justify-between gap-2 text-xs sm:flex-row"
            style={{ color: "var(--text-muted)" }}
          >
            <span>
              © {new Date().getFullYear()} {PROFILE_CONFIG.name[locale]} (@{PROFILE_CONFIG.handle})
            </span>
            <span className="font-mono-code">{copy.footerNote}</span>
          </footer>
        </section>
      </main>
    </div>
  );
}
