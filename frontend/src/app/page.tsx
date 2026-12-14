"use client";

import { Github } from "@/components/Icons";
import { useEffect, useState, useRef } from "react";
import Link from "next/link";
import { motion, useInView, animate } from "framer-motion";
import {
  ArrowRight, Brain, Sparkles, BookOpen, Target, ExternalLink, ChevronRight,
  Zap, Code2, Layers, Rocket, Terminal, GraduationCap, Cpu
} from "lucide-react";
import SectionWrapper from "@/components/SectionWrapper";
import NeonSwimBackdrop from "@/components/NeonSwimBackdrop";
import { api, type ProjectWithTech, type BuildLog } from "@/lib/api";
import { fallbackProjects, fallbackSettings, fallbackBuildLogs } from "@/lib/fallbackData";

// ─── Stagger animation helpers ────────────────────────────
const stagger = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.08, delayChildren: 0.3 },
  },
};

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] } },
};

// ─── Animated counter component ───────────────────────────
function AnimatedCounter({ target, suffix = "" }: { target: number; suffix?: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  useEffect(() => {
    if (!isInView) return;
    const controls = animate(0, target, {
      duration: 1.8,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (latest) => {
        setCount(Math.round(latest));
      },
    });

    return () => controls.stop();
  }, [isInView, target]);

  return (
    <motion.span
      ref={ref}
      initial={{ opacity: 0, y: 12, scale: 0.95 }}
      animate={isInView ? { opacity: 1, y: 0, scale: 1 } : {}}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      className="counter-number inline-block tabular-nums"
    >
      {count}
      <span className="text-[var(--color-brand)]">{suffix}</span>
    </motion.span>
  );
}

// ─── Typewriter component ─────────────────────────────────
function TypewriterText({ text }: { text: string }) {
  const [displayText, setDisplayText] = useState("");
  const [showCursor, setShowCursor] = useState(true);

  useEffect(() => {
    let i = 0;
    const timer = setInterval(() => {
      if (i < text.length) {
        setDisplayText(text.slice(0, i + 1));
        i++;
      } else {
        clearInterval(timer);
        // Keep cursor blinking for a bit after finishing
        setTimeout(() => setShowCursor(false), 2000);
      }
    }, 80);
    return () => clearInterval(timer);
  }, [text]);

  return (
    <span>
      {displayText}
      {showCursor && (
        <span className="inline-block w-[3px] h-[1em] bg-[var(--color-brand)] ml-1 align-middle" style={{ animation: 'typewriter-cursor 0.8s step-end infinite' }} />
      )}
    </span>
  );
}

// ─── Get category accent class ────────────────────────────
function getCategoryAccent(category: string): string {
  switch (category) {
    case "AI/ML": return "card-accent-ai";
    case "Web": return "card-accent-web";
    case "Data": return "card-accent-data";
    case "Hackathon": return "card-accent-hackathon";
    default: return "card-accent-ai";
  }
}

export default function HomePage() {
  const [projects, setProjects] = useState<ProjectWithTech[]>(() =>
    fallbackProjects.filter((p) => p.featured)
  );
  const [settings, setSettings] = useState<Record<string, string>>(() => fallbackSettings);
  const [buildLogs, setBuildLogs] = useState<BuildLog[]>(() => fallbackBuildLogs.slice(0, 3));
  const [loaded, setLoaded] = useState(true);

  useEffect(() => {
    Promise.all([
      api.getProjects({ featured: "true" }),
      api.getSettings(),
      api.getBuildLogs(),
    ])
      .then(([proj, sett, logs]) => {
        if (proj && proj.length > 0) setProjects(proj);
        if (sett && Object.keys(sett).length > 0) setSettings(sett);
        if (logs && logs.length > 0) setBuildLogs(logs.slice(0, 3));
        setLoaded(true);
      })
      .catch(() => setLoaded(true));

    api.trackPageView("/");
  }, []);

  const currentProject =
    projects.find((p) => p.slug === "swasthya-sathi-ai") ||
    fallbackProjects.find((p) => p.slug === "swasthya-sathi-ai") ||
    projects.find((p) => p.status === "live" || p.status === "in-development") ||
    projects[0];

  return (
    <div className="relative">
      {/* ─── Hero ──────────────────────────────────────── */}
      <section className="relative min-h-[82vh] flex items-center justify-center overflow-hidden">
        {/* Static Hero Focal Spotlight */}
        <div
          aria-hidden="true"
          className="absolute inset-0 overflow-hidden pointer-events-none"
          style={{
            WebkitMaskImage: 'linear-gradient(to bottom, #000 65%, transparent 100%)',
            maskImage: 'linear-gradient(to bottom, #000 65%, transparent 100%)',
          }}
        >
          <div className="absolute -top-32 right-0 w-[520px] h-[520px] rounded-full bg-[var(--color-brand)] opacity-[0.10] blur-[130px]" />
          <div className="absolute -bottom-32 -left-24 w-[440px] h-[440px] rounded-full bg-[var(--color-accent)] opacity-[0.07] blur-[120px]" />
        </div>

        <div className="relative w-full max-w-6xl mx-auto px-4 sm:px-6 py-12 md:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-10 lg:gap-12">
            {/* Left Column: Headline & CTAs */}
            <motion.div
              variants={stagger}
              initial="hidden"
              animate="visible"
              className="lg:col-span-7 text-center lg:text-left"
            >
              {/* Label */}
              <motion.div variants={fadeUp} className="mb-6 flex justify-center lg:justify-start">
                <span className="section-label badge-glow inline-flex items-center gap-2 px-4 py-1.5 rounded-full border bg-[var(--color-surface-elevated)]">
                  <span className="w-2 h-2 rounded-full bg-[var(--color-success)]" />
                  {settings.hero_title ? "Available for opportunities" : "Portfolio"}
                </span>
              </motion.div>

              {/* Main Headline with typewriter */}
              <motion.h1
                variants={fadeUp}
                className="text-[clamp(1.85rem,7vw,4.25rem)] font-black leading-[1.08] tracking-[-0.04em] mb-6"
              >
                <span className="gradient-text-live">
                  <TypewriterText text="BUILDING WITH AI." />
                </span>
                <br />
                <span className="text-[var(--color-text-primary)]">LEARNING IN PUBLIC.</span>
              </motion.h1>

              {/* Subtitle */}
              <motion.div variants={fadeUp} className="mb-3">
                <h2 className="text-xl md:text-2xl font-semibold text-[var(--color-text-primary)]">
                  {settings.site_title || "Rahul Prasad Das"}
                </h2>
              </motion.div>

              <motion.p
                variants={fadeUp}
                className="text-[var(--color-text-secondary)] text-base sm:text-lg md:text-xl font-medium mb-8 max-w-2xl mx-auto lg:mx-0"
              >
                {settings.hero_subtitle || "AI/ML • Data • Full Stack"}
              </motion.p>

              {/* CTA Buttons */}
              <motion.div variants={fadeUp} className="flex flex-wrap justify-center lg:justify-start gap-3 sm:gap-4">
                <Link href="/work" className="btn btn-primary group">
                  Explore my work
                  <ArrowRight
                    size={16}
                    className="transition-transform group-hover:translate-x-1"
                  />
                </Link>
                <Link href="/resume" className="btn btn-secondary">
                  View Resume
                </Link>
              </motion.div>
            </motion.div>

            {/* Right Column: Static System Architecture Snapshot Card */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-5"
            >
              <div className="card p-5 sm:p-6 border-[var(--color-border)] bg-[var(--color-surface-elevated)] shadow-xl">
                <NeonSwimBackdrop variant="intense" />

                {/* Card Header */}
                <div className="flex items-center justify-between gap-2 pb-4 mb-4 border-b border-[var(--color-border-subtle)]">
                  <div className="flex items-center gap-2 min-w-0">
                    <Terminal size={15} className="text-[var(--color-brand)] shrink-0" />
                    <span className="font-mono text-xs font-semibold text-[var(--color-text-primary)] truncate">
                      system-architecture.ts
                    </span>
                  </div>
                  <span className="text-[10px] font-mono font-bold px-2.5 py-0.5 rounded-full bg-emerald-500/12 text-emerald-700 dark:text-emerald-300 border border-emerald-500/25 shrink-0">
                    10+ SYSTEMS
                  </span>
                </div>

                {/* Architecture Rows */}
                <div className="space-y-3 mb-5">
                  <div className="p-3 rounded-xl bg-[var(--color-surface-alt)] border border-[var(--color-border-subtle)] flex items-start gap-3">
                    <div className="w-8 h-8 rounded-lg bg-[var(--color-brand-glow)] text-[var(--color-brand)] flex items-center justify-center shrink-0 mt-0.5">
                      <Cpu size={16} />
                    </div>
                    <div className="min-w-0">
                      <div className="text-xs font-mono font-bold text-[var(--color-text-primary)]">
                        AI &amp; RAG Pipelines
                      </div>
                      <div className="text-xs text-[var(--color-text-secondary)] mt-0.5">
                        Odia/Hindi NLP · Vector Search · Clinical Guardrails
                      </div>
                    </div>
                  </div>

                  <div className="p-3 rounded-xl bg-[var(--color-surface-alt)] border border-[var(--color-border-subtle)] flex items-start gap-3">
                    <div className="w-8 h-8 rounded-lg bg-[var(--color-brand-glow)] text-[var(--color-brand)] flex items-center justify-center shrink-0 mt-0.5">
                      <Layers size={16} />
                    </div>
                    <div className="min-w-0">
                      <div className="text-xs font-mono font-bold text-[var(--color-text-primary)]">
                        Full-Stack Web Stack
                      </div>
                      <div className="text-xs text-[var(--color-text-secondary)] mt-0.5">
                        Next.js 16 · React 19 · TypeScript · PostgreSQL
                      </div>
                    </div>
                  </div>

                  <div className="p-3 rounded-xl bg-[var(--color-surface-alt)] border border-[var(--color-border-subtle)] flex items-start gap-3">
                    <div className="w-8 h-8 rounded-lg bg-[var(--color-brand-glow)] text-[var(--color-brand)] flex items-center justify-center shrink-0 mt-0.5">
                      <GraduationCap size={16} />
                    </div>
                    <div className="min-w-0">
                      <div className="text-xs font-mono font-bold text-[var(--color-text-primary)]">
                        B.Tech CSE · ABIT Cuttack
                      </div>
                      <div className="text-xs text-[var(--color-text-secondary)] mt-0.5">
                        2023–2027 · 8.6 CGPA · Cuttack, Odisha
                      </div>
                    </div>
                  </div>
                </div>

                {/* Flagship Quick Links */}
                <div className="grid grid-cols-2 gap-2.5 mb-4">
                  <Link
                    href="/work/swasthya-sathi-ai"
                    className="p-2.5 rounded-xl bg-[var(--color-surface)] border border-[var(--color-border)] hover:border-[var(--color-brand)] transition-colors group"
                  >
                    <div className="text-[10px] font-mono text-emerald-700 dark:text-emerald-300 font-semibold">
                      LIVE AI APP
                    </div>
                    <div className="text-xs font-bold text-[var(--color-text-primary)] group-hover:text-[var(--color-brand)] truncate mt-0.5">
                      Swasthya Sathi AI
                    </div>
                  </Link>
                  <Link
                    href="/work/abit-eventhub"
                    className="p-2.5 rounded-xl bg-[var(--color-surface)] border border-[var(--color-border)] hover:border-[var(--color-brand)] transition-colors group"
                  >
                    <div className="text-[10px] font-mono text-[var(--color-brand)] font-semibold">
                      CAMPUS PLATFORM
                    </div>
                    <div className="text-xs font-bold text-[var(--color-text-primary)] group-hover:text-[var(--color-brand)] truncate mt-0.5">
                      ABIT EventHub
                    </div>
                  </Link>
                </div>

                {/* Card Footer */}
                <div className="flex items-center justify-between pt-3 border-t border-[var(--color-border-subtle)] text-xs font-mono">
                  <Link
                    href="/lab"
                    className="text-[var(--color-brand)] hover:underline font-semibold flex items-center gap-1"
                  >
                    Try AI Lab <ArrowRight size={12} />
                  </Link>
                  <Link
                    href="/work"
                    className="text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] flex items-center gap-1"
                  >
                    All 10 Projects <ChevronRight size={13} />
                  </Link>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ─── Stats Bar — Animated Counters ─────────────── */}
      <SectionWrapper className="max-w-6xl mx-auto px-4 sm:px-6 pb-20">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6"
        >
          {[
            { value: 10, suffix: "+", label: "Projects Built", icon: Rocket, color: "var(--color-brand)" },
            { value: 33, suffix: "+", label: "Technologies", icon: Code2, color: "var(--color-accent)" },
            { value: 3, suffix: "+", label: "AI/ML Apps", icon: Brain, color: "var(--color-success)" },
            { value: 10, suffix: "+", label: "Live Demos", icon: Zap, color: "var(--color-warning)" },
          ].map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              className="relative glass-panel rounded-2xl p-4 sm:p-6 text-center group hover:scale-[1.02] transition-transform duration-300"
            >
              <stat.icon size={20} className="mx-auto mb-3 opacity-60" style={{ color: stat.color }} />
              <div className="text-3xl md:text-4xl font-black mb-1" style={{ color: stat.color }}>
                <AnimatedCounter target={stat.value} suffix={stat.suffix} />
              </div>
              <p className="text-xs font-mono font-medium uppercase tracking-wider text-[var(--color-text-muted)]">
                {stat.label}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </SectionWrapper>

      {/* ─── Currently Building ────────────────────────── */}
      {currentProject && (
        <SectionWrapper className="max-w-6xl mx-auto px-4 sm:px-6 pb-20">
          <div className="card border-[var(--color-brand)]/20 bg-gradient-to-br from-[var(--color-surface-elevated)] to-[var(--color-brand-glow)] overflow-hidden">
            <NeonSwimBackdrop variant="intense" />
            {/* Left accent bar */}
            <div className="absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-[var(--color-brand)] to-[var(--color-accent)]" />
            
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pl-3 sm:pl-4">
              <div className="flex items-start gap-3 sm:gap-4 min-w-0">
                <div className="shrink-0 p-2.5 sm:p-3 rounded-2xl bg-[var(--color-brand-glow)] text-[var(--color-brand)]">
                  <Brain size={24} />
                </div>
                <div className="min-w-0">
                  <span className="section-label text-xs">
                    {currentProject.status === "live" ? "Featured Flagship" : "Currently Building"}
                  </span>
                  <h3 className="text-xl font-bold mt-1">{currentProject.title}</h3>
                  <p className="text-[var(--color-text-secondary)] text-sm mt-1">
                    {currentProject.shortDescription}
                  </p>
                  <div className="flex flex-wrap gap-2 mt-3">
                    {currentProject.technologies.slice(0, 5).map((tech) => (
                      <span key={tech.id} className="badge text-xs">
                        {tech.name}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
              <div className="flex flex-wrap items-center gap-3 self-start md:self-center shrink-0">
                {currentProject.liveUrl && (
                  <a
                    href={currentProject.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-primary text-xs py-2 px-3 flex items-center gap-1.5 whitespace-nowrap"
                  >
                    <ExternalLink size={14} /> Live Demo
                  </a>
                )}
                <Link
                  href={`/work/${currentProject.slug}`}
                  className="btn btn-ghost text-[var(--color-brand)] whitespace-nowrap"
                >
                  Case study <ChevronRight size={16} />
                </Link>
              </div>
            </div>
          </div>
        </SectionWrapper>
      )}

      {/* ─── Now Section ───────────────────────────────── */}
      <SectionWrapper className="max-w-6xl mx-auto px-4 sm:px-6 pb-24" delay={0.1}>
        <div className="mb-8">
          <span className="section-label">Now</span>
          <h2 className="section-title mt-2">What I&apos;m up to</h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            {
              icon: Brain,
              label: "Learning",
              value: settings.currently_learning || "Deep Learning → LLM → Agentic AI",
              color: "var(--color-brand)",
            },
            {
              icon: Sparkles,
              label: "Building",
              value: settings.currently_building_title || "Arogya Sahayak",
              color: "var(--color-accent)",
            },
            {
              icon: BookOpen,
              label: "Preparing",
              value: settings.currently_preparing || "AI/ML + Software Engineering",
              color: "var(--color-success)",
            },
            {
              icon: Target,
              label: "Goal",
              value: settings.current_goal || "AI/ML / Data Science Internship",
              color: "var(--color-warning)",
            },
          ].map((item, i) => (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              className="card group cursor-default"
            >
              <item.icon
                size={20}
                style={{ color: item.color }}
                className="mb-3"
              />
              <p className="text-xs font-mono font-semibold tracking-wider uppercase text-[var(--color-text-muted)] mb-1">
                {item.label}
              </p>
              <p className="text-sm font-semibold text-[var(--color-text-primary)]">
                {item.value}
              </p>
            </motion.div>
          ))}
        </div>
      </SectionWrapper>

      {/* ─── Featured Projects ─────────────────────────── */}
      <SectionWrapper className="max-w-6xl mx-auto px-4 sm:px-6 pb-24" delay={0.1}>
        <div className="flex items-end justify-between mb-8">
          <div>
            <span className="section-label">Project Lab</span>
            <h2 className="section-title mt-2">Featured Work</h2>
          </div>
          <Link
            href="/work"
            className="btn btn-ghost hidden sm:flex items-center gap-1"
          >
            View all <ArrowRight size={14} />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {(loaded ? projects.slice(0, 6) : Array(6).fill(null)).map((project, i) =>
            project ? (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
              >
                <Link href={`/work/${project.slug}`} className="block group h-full">
                  <div className={`card h-full flex flex-col ${getCategoryAccent(project.category)}`}>
                    <NeonSwimBackdrop />
                    {/* Status */}
                    <div className="flex items-center justify-between gap-2 mb-4">
                      <span className={`text-xs font-mono font-semibold status-${project.status}`}>
                        {project.status.replace("-", " ").toUpperCase()}
                      </span>
                      <span className="badge">{project.category}</span>
                    </div>

                    {/* Title */}
                    <h3 className="text-lg font-bold mb-2 text-[var(--color-text-primary)] group-hover:text-[var(--color-brand)] transition-colors">
                      {project.title}
                    </h3>

                    {/* Description */}
                    <p className="text-sm text-[var(--color-text-secondary)] mb-4 flex-1 leading-relaxed">
                      {project.shortDescription}
                    </p>

                    {/* Impact highlight */}
                    {project.results && (
                      <div className="mb-4 px-3 py-2 rounded-xl bg-[var(--color-surface-alt)] border border-[var(--color-border-subtle)] text-xs text-[var(--color-text-secondary)] line-clamp-2">
                        <span className="font-mono font-semibold text-[var(--color-brand)]">Impact: </span>
                        {project.results}
                      </div>
                    )}

                    {/* Tech */}
                    <div className="flex flex-wrap gap-1.5 mb-4">
                      {project.technologies.slice(0, 4).map((tech: any) => (
                        <span key={tech.id} className="badge text-[11px]">
                          {tech.name}
                        </span>
                      ))}
                      {project.technologies.length > 4 && (
                        <span className="badge text-[11px]">
                          +{project.technologies.length - 4}
                        </span>
                      )}
                    </div>

                    {/* Links */}
                    <div className="flex items-center gap-3 pt-3 border-t border-[var(--color-border-subtle)]">
                      {project.liveUrl && (
                        <span className="text-xs font-semibold text-[var(--color-success)] flex items-center gap-1.5">
                          <span className="live-dot" style={{ width: 6, height: 6 }} />
                          <span>Live</span>
                        </span>
                      )}
                      {project.githubUrl && (
                        <span className="text-xs font-medium text-[var(--color-text-muted)] flex items-center gap-1">
                          <Github size={12} /> Code
                        </span>
                      )}
                      <span className="ml-auto text-xs font-mono font-semibold text-[var(--color-brand)] flex items-center gap-1 group-hover:translate-x-0.5 transition-transform">
                        Case Study <ArrowRight size={12} />
                      </span>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ) : (
              <div key={i} className="card animate-pulse h-64">
                <div className="h-4 w-20 bg-[var(--color-surface-alt)] rounded mb-4" />
                <div className="h-6 w-3/4 bg-[var(--color-surface-alt)] rounded mb-2" />
                <div className="h-4 w-full bg-[var(--color-surface-alt)] rounded mb-1" />
                <div className="h-4 w-2/3 bg-[var(--color-surface-alt)] rounded" />
              </div>
            )
          )}
        </div>

        <Link
          href="/work"
          className="btn btn-ghost sm:hidden flex items-center gap-1 mt-6 justify-center"
        >
          View all projects <ArrowRight size={14} />
        </Link>
      </SectionWrapper>

      {/* ─── Build Log Preview ─────────────────────────── */}
      {buildLogs.length > 0 && (
        <SectionWrapper className="max-w-6xl mx-auto px-4 sm:px-6 pb-24" delay={0.1}>
          <div className="mb-8">
            <span className="section-label">Build Log</span>
            <h2 className="section-title mt-2">Recent Updates</h2>
          </div>

          <div className="space-y-4">
            {buildLogs.map((log, i) => (
              <motion.div
                key={log.id}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="card flex gap-4"
              >
                <div className="flex-shrink-0 w-16 text-center">
                  <div className="text-2xl font-black text-[var(--color-brand)]">
                    {new Date(log.date).getDate().toString().padStart(2, "0")}
                  </div>
                  <div className="text-xs font-mono text-[var(--color-text-muted)] uppercase">
                    {new Date(log.date).toLocaleString("en", { month: "short" })}
                  </div>
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="font-bold mb-1">{log.title}</h3>
                  <p className="text-sm text-[var(--color-text-secondary)] line-clamp-2">
                    {log.content.replace(/[#*\-✅→✓]/g, "").slice(0, 150)}...
                  </p>
                  {log.tags && (
                    <div className="flex gap-2 mt-2">
                      {log.tags.split(",").slice(0, 3).map((tag) => (
                        <span key={tag} className="badge text-[10px]">
                          {tag.trim()}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        </SectionWrapper>
      )}

      {/* ─── CTA Section ───────────────────────────────── */}
      <SectionWrapper className="max-w-6xl mx-auto px-4 sm:px-6 pb-8">
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[var(--color-brand)] to-[var(--color-brand-dark)] p-7 sm:p-12 md:p-16 text-center text-white">
          <div className="absolute inset-0 opacity-10">
            <div className="absolute top-0 left-0 w-40 h-40 rounded-full bg-white blur-[80px]" />
            <div className="absolute bottom-0 right-0 w-60 h-60 rounded-full bg-[var(--color-accent)] blur-[100px]" />
          </div>
          <div className="relative z-10">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-black mb-4">
              Let&apos;s build something together
            </h2>
            <p className="text-white/80 max-w-lg mx-auto mb-8 text-base sm:text-lg">
              I&apos;m always open to discussing new projects, internship
              opportunities, or interesting collaborations.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link
                href="/contact"
                className="btn font-bold hover:opacity-90"
                style={{ backgroundColor: 'white', color: '#4F46E5' }}
              >
                Get in touch <ArrowRight size={16} />
              </Link>
              <Link
                href="/work"
                className="btn border border-white/30 text-white hover:bg-white/10"
              >
                See my work
              </Link>
            </div>
          </div>
        </div>
      </SectionWrapper>
    </div>
  );
}
