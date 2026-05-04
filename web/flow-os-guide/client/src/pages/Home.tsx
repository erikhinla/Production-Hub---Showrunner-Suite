/**
 * FLOW Agent OS — Proof of System
 * Design: Ops Center / Mission Control
 * Dark background (#080c14), teal accent (#00d4b4), Space Grotesk + JetBrains Mono
 * Layout: Fixed left sidebar + scrollable main content
 * All sections from spec_lock_and_workflow.md
 */

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, ChevronRight, Check, AlertTriangle, X, Info, ArrowRight, Copy, CheckCheck } from "lucide-react";

// ─── CDN image URLs ───────────────────────────────────────────────────────────
const IMGS = {
  ep01: "https://d2xsxph8kpxj0f.cloudfront.net/310519663127987916/hxHcXaRgupRMMqeJnVKyMw/EP01_Normal_Routes_4936297a.png",
  ep03: "https://d2xsxph8kpxj0f.cloudfront.net/310519663127987916/hxHcXaRgupRMMqeJnVKyMw/EP03_The_Inventory_dc27f8a3.png",
  ep04: "https://d2xsxph8kpxj0f.cloudfront.net/310519663127987916/hxHcXaRgupRMMqeJnVKyMw/EP04_The_Architect_ccad053b.png",
  architect: "https://d2xsxph8kpxj0f.cloudfront.net/310519663127987916/hxHcXaRgupRMMqeJnVKyMw/CHAR_The_Architect_AI_eaf84c94.png",
  system: "https://d2xsxph8kpxj0f.cloudfront.net/310519663127987916/hxHcXaRgupRMMqeJnVKyMw/THEME_The_System_9a52b3ab.png",
  passenger: "https://d2xsxph8kpxj0f.cloudfront.net/310519663127987916/hxHcXaRgupRMMqeJnVKyMw/THEME_The_Passenger_9d5f6027.png",
};

// ─── Data ─────────────────────────────────────────────────────────────────────
const NAV_ITEMS = [
  { id: "proof", label: "Proof of System", sysId: "SYS-001" },
  { id: "pipeline", label: "System Map", sysId: "SYS-002" },
  { id: "terms", label: "Term Definitions", sysId: "SYS-003" },
  { id: "claims", label: "Claims Audit", sysId: "SYS-004" },
  { id: "vocab", label: "Vocabulary Lock", sysId: "SYS-005" },
  { id: "thesis", label: "Teaser Thesis", sysId: "SYS-006" },
  { id: "ui", label: "UI Proof Screens", sysId: "SYS-007" },
  { id: "workflow", label: "Notion Workflow", sysId: "SYS-008" },
];

const PIPELINE_PHASES = [
  {
    id: "PHASE-00", name: "Canon Lock",
    input: "Raw scripts, world-building notes",
    output: "Version-controlled, locked-down .txt, .docx, and .pdf scripts; voice & sound bibles",
    check: "All files are read-only; checksums match.",
    status: "COMPLETE",
  },
  {
    id: "PHASE-01", name: "Audio Masters",
    input: "Locked scripts, voice specs",
    output: "Mixed & mastered .wav and .mp3 files for all episodes & trailers, meeting loudness specs",
    check: "All audio files pass -16 LUFS & -1.0 dBTP checks.",
    status: "PENDING",
  },
  {
    id: "PHASE-02", name: "Stems & Sessions",
    input: "Raw voice renders, SFX library",
    output: "Packaged .zip files of dialogue, music, and SFX stems per episode",
    check: "File counts in each .zip match the session manifest.",
    status: "PENDING",
  },
  {
    id: "PHASE-03", name: "Transcripts & Show Notes",
    input: "Canon lock scripts, episode metadata",
    output: "Formatted .txt and .docx transcripts; Markdown show notes for each episode",
    check: "Word count of transcripts matches dialogue in audio masters.",
    status: "PENDING",
  },
  {
    id: "PHASE-04", name: "Artwork",
    input: "Visual bible, branding guide",
    output: "Cover art, episode art, and social media headers in specified sizes and formats",
    check: "All images are generated at the correct resolution and pass visual QC.",
    status: "COMPLETE",
  },
  {
    id: "PHASE-05", name: "Social Assets",
    input: "Audio masters, artwork, marketing copy",
    output: "Short-form video clips, audiograms, and quote/character cards per episode",
    check: "All assets are generated in correct formats/sizes with corresponding copy.",
    status: "PENDING",
  },
  {
    id: "PHASE-06", name: "Marketing Copy",
    input: "Core messaging document",
    output: "Finalized loglines, pitches, hooks, and launch sequence copy",
    check: "All copy is 100% aligned with the CoreMessaging.md file.",
    status: "COMPLETE",
  },
  {
    id: "PHASE-07", name: "Press Kit",
    input: "Marketing copy, key art",
    output: "A .md file with all press kit text and a designed, press-ready .pdf one-sheet",
    check: "PDF renders correctly and contains all required text sections.",
    status: "COMPLETE",
  },
  {
    id: "PHASE-08", name: "Publishing Setup",
    input: "Show metadata, hosting credentials",
    output: "A complete set of platform submission checklists and a validated RSS feed",
    check: "RSS feed passes validation with all required metadata fields populated.",
    status: "COMPLETE",
  },
  {
    id: "PHASE-09", name: "Website / Link Hub",
    input: "Website copy deck, all visual assets",
    output: "A built, functional index.html file or a populated link-in-bio page",
    check: "The final webpage renders correctly and all links are live.",
    status: "IN PROGRESS",
  },
];

const TERMS = [
  {
    term: "ONE-SHOT",
    definition: "A single, uninterruptible execution of the entire 10-phase production pipeline from a single command.",
    criteria: "The system is invoked once and runs to completion or failure without human input.",
  },
  {
    term: "Atomic Build Mode",
    definition: "The principle that a ONE-SHOT build is transactional: it either completes all 10 phases successfully or it fails and rolls back, leaving no partial state.",
    criteria: "If any phase fails, no files are committed to the final delivery package.",
  },
  {
    term: "Orchestrated System",
    definition: "The end-to-end infrastructure (FLOW Agent OS) that manages the pipeline, tools, data flow, and QC gates without manual intervention.",
    criteria: "The entire process from phase 00 to 09 is executed by the agent, not a human.",
  },
  {
    term: "Build Cycle",
    definition: "A single, complete run of the Atomic Build Mode, resulting in either a successful delivery package or a failed build log.",
    criteria: "A build is initiated, and a terminal status of COMPLETE or FAILED is returned.",
  },
  {
    term: "Canon Lock",
    definition: "The process of finalizing all creative inputs (scripts, bibles) into a read-only, version-controlled state that serves as the immutable source of truth for a build cycle.",
    criteria: "All files in the 00_CANON_LOCK/ directory are hashed, and any change attempt aborts the build.",
  },
  {
    term: "QC Gates",
    definition: "Automated checks at the end of each phase that validate outputs against the spec before the next phase can begin.",
    criteria: "The Acceptance Check for each of the 10 phases must pass automatically.",
  },
];

const CLAIMS = [
  {
    claim: '"1 prompt"',
    status: "SCOPED",
    note: "A single, orchestrated build initiated from a master runbook. It's not one sentence — it's one execution command that triggers a pre-defined, complex pipeline. The prompt is the entire configuration, not a simple text query.",
  },
  {
    claim: '"Build time < 60 min"',
    status: "SCOPED",
    note: "Key pipeline phases, like full-episode voice generation or social asset packaging, execute in minutes, not hours. The full end-to-end build is longer, but individual high-value phases are extremely fast.",
  },
  {
    claim: '"Scored"',
    status: "FALSE",
    note: "Sound design and audio motifs are implemented. We have a sound palette and SFX, but a full, generative musical score is not yet part of the automated pipeline.",
  },
  {
    claim: '"Delivered"',
    status: "SAFE",
    note: "A complete, 196-item final delivery package — including audio masters, transcripts, artwork, and publishing specs — was generated in a single, orchestrated build.",
  },
  {
    claim: '"No direction notes"',
    status: "SCOPED",
    note: "No manual routing or coordination overhead. The system executes based on the pre-defined Canon Lock. It doesn't eliminate the need for creative direction before the lock, but it eliminates it during the build.",
  },
];

const VOCAB_ALLOWED = [
  "Orchestrated build", "Governed production", "Repeatable pipeline",
  "Observable throughput", "Traceable outputs", "QC gates",
  "Canon lock", "No manual routing", "System-native",
  "End-to-end workflow", "Production infrastructure", "Build cycle",
];

const VOCAB_FORBIDDEN = [
  "AI makes films", "AI-generated", "Creative AI",
  "Content machine", "Magic", "The AI decided",
  "Prompt-to-movie", "Unsupervised", "Artificial intelligence",
  "Generative", "Assets", "AI output",
];

const UI_SCREENS = [
  {
    rank: "01",
    name: "Production Workflow / Hub View",
    why: "The master view. Shows all 10 phases, their status (READY, PENDING, COMPLETE), and the interconnectedness. It's the visual representation of the entire orchestrated system.",
  },
  {
    rank: "02",
    name: "Episode Breakdown",
    why: "Proves the system isn't just executing — it's parsing. Shows that the master script has been broken down into scenes, characters, and line counts, which is the necessary input for automated voice casting and audio production.",
  },
  {
    rank: "03",
    name: "QC Checklist / Export Specs",
    why: "The final gate. Shows the detailed, technical requirements (loudness, bitrate, file formats) that the system must meet. Proves the output isn't just creative — it's governed and meets professional standards.",
  },
];

// ─── Sub-components ───────────────────────────────────────────────────────────

function SysId({ id }: { id: string }) {
  return (
    <span className="sys-id">{id}</span>
  );
}

function StatusBadge({ status }: { status: string }) {
  if (status === "COMPLETE" || status === "SAFE") {
    return (
      <span className="badge-complete inline-flex items-center gap-1 px-2 py-0.5 rounded text-xs font-mono font-medium">
        <Check size={10} /> {status === "SAFE" ? "SAFE TO CLAIM" : status}
      </span>
    );
  }
  if (status === "SCOPED") {
    return (
      <span className="badge-scoped inline-flex items-center gap-1 px-2 py-0.5 rounded text-xs font-mono font-medium">
        <AlertTriangle size={10} /> SAFE IF SCOPED
      </span>
    );
  }
  if (status === "FALSE") {
    return (
      <span className="badge-false inline-flex items-center gap-1 px-2 py-0.5 rounded text-xs font-mono font-medium">
        <X size={10} /> NOT TRUE YET
      </span>
    );
  }
  if (status === "IN PROGRESS") {
    return (
      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-xs font-mono font-medium"
        style={{ background: "oklch(0.55 0.14 240 / 0.2)", color: "oklch(0.75 0.14 240)", border: "1px solid oklch(0.55 0.14 240 / 0.4)" }}>
        <span className="w-1.5 h-1.5 rounded-full bg-current animate-pulse inline-block" /> IN PROGRESS
      </span>
    );
  }
  return (
    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-xs font-mono font-medium"
      style={{ background: "oklch(0.3 0.005 240 / 0.5)", color: "oklch(0.5 0.005 240)", border: "1px solid oklch(0.3 0.005 240)" }}>
      PENDING
    </span>
  );
}

function PipelinePhase({ phase, index }: { phase: typeof PIPELINE_PHASES[0]; index: number }) {
  const [open, setOpen] = useState(false);
  return (
    <motion.div
      initial={{ opacity: 0, x: -10 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: index * 0.04 }}
      className="sys-card overflow-hidden"
    >
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center gap-4 p-4 text-left hover:bg-white/[0.03] transition-colors"
      >
        <div className="flex-shrink-0 w-8 h-8 rounded flex items-center justify-center"
          style={{ background: "oklch(0.82 0.14 175 / 0.12)", border: "1px solid oklch(0.82 0.14 175 / 0.3)" }}>
          <span className="font-mono text-xs font-bold" style={{ color: "oklch(0.82 0.14 175)" }}>
            {String(index).padStart(2, "0")}
          </span>
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-3 flex-wrap">
            <SysId id={phase.id} />
            <span className="font-display font-semibold text-sm text-white">{phase.name}</span>
          </div>
        </div>
        <div className="flex items-center gap-3 flex-shrink-0">
          <StatusBadge status={phase.status} />
          <ChevronDown
            size={14}
            className="text-muted-foreground transition-transform"
            style={{ transform: open ? "rotate(180deg)" : "rotate(0deg)" }}
          />
        </div>
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="overflow-hidden"
          >
            <div className="px-4 pb-4 pt-0 grid grid-cols-1 md:grid-cols-3 gap-3 border-t border-white/[0.06]">
              {[
                { label: "INPUT", value: phase.input },
                { label: "OUTPUT", value: phase.output },
                { label: "ACCEPTANCE CHECK", value: phase.check },
              ].map(({ label, value }) => (
                <div key={label} className="pt-3">
                  <div className="sys-id mb-1.5">{label}</div>
                  <p className="text-sm text-muted-foreground leading-relaxed">{value}</p>
                </div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

function TermCard({ term, index }: { term: typeof TERMS[0]; index: number }) {
  const [open, setOpen] = useState(false);
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05 }}
      className="sys-card overflow-hidden"
    >
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between gap-4 p-4 text-left hover:bg-white/[0.03] transition-colors"
      >
        <div>
          <div className="font-display font-semibold text-white text-sm">{term.term}</div>
          {!open && (
            <p className="text-xs text-muted-foreground mt-0.5 line-clamp-1">{term.definition}</p>
          )}
        </div>
        <ChevronRight
          size={14}
          className="text-muted-foreground flex-shrink-0 transition-transform"
          style={{ transform: open ? "rotate(90deg)" : "rotate(0deg)" }}
        />
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="overflow-hidden"
          >
            <div className="px-4 pb-4 border-t border-white/[0.06] space-y-3 pt-3">
              <div>
                <div className="sys-id mb-1">DEFINITION</div>
                <p className="text-sm text-foreground/80 leading-relaxed">{term.definition}</p>
              </div>
              <div>
                <div className="sys-id mb-1">ACCEPTANCE CRITERIA</div>
                <p className="text-sm text-muted-foreground leading-relaxed">{term.criteria}</p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

function CopyButton({ text }: { text: string }) {
  const [copied, setCopied] = useState(false);
  return (
    <button
      onClick={() => {
        navigator.clipboard.writeText(text);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
      }}
      className="p-1.5 rounded hover:bg-white/10 transition-colors"
      title="Copy"
    >
      {copied ? <CheckCheck size={13} style={{ color: "oklch(0.82 0.14 175)" }} /> : <Copy size={13} className="text-muted-foreground" />}
    </button>
  );
}

// ─── Section wrapper ──────────────────────────────────────────────────────────
function Section({ id, sysId, title, children, bgImg }: {
  id: string; sysId: string; title: string; children: React.ReactNode; bgImg?: string;
}) {
  return (
    <section id={id} className="relative py-12 px-6 lg:px-10">
      {bgImg && (
        <div
          className="absolute inset-0 bg-cover bg-center pointer-events-none"
          style={{
            backgroundImage: `url(${bgImg})`,
            opacity: 0.07,
            filter: "grayscale(0.3)",
          }}
        />
      )}
      <div className="relative z-10 max-w-4xl">
        <div className="flex items-center gap-3 mb-6">
          <div className="teal-line h-6 rounded-full flex-shrink-0" />
          <SysId id={sysId} />
          <h2 className="font-display font-bold text-xl text-white">{title}</h2>
        </div>
        {children}
      </div>
    </section>
  );
}

// ─── Main page ────────────────────────────────────────────────────────────────
export default function Home() {
  const [activeSection, setActiveSection] = useState("proof");
  const [vocabTab, setVocabTab] = useState<"allowed" | "forbidden">("allowed");
  const mainRef = useRef<HTMLDivElement>(null);

  // Scroll spy
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: "-40% 0px -55% 0px" }
    );
    NAV_ITEMS.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const completedPhases = PIPELINE_PHASES.filter(p => p.status === "COMPLETE").length;

  return (
    <div className="min-h-screen flex" style={{ background: "oklch(0.09 0.015 240)" }}>

      {/* ── Sidebar ── */}
      <aside className="hidden lg:flex flex-col w-64 flex-shrink-0 sticky top-0 h-screen border-r border-white/[0.06]"
        style={{ background: "oklch(0.10 0.016 240)" }}>

        {/* Logo */}
        <div className="p-5 border-b border-white/[0.06]">
          <div className="flex items-center gap-2 mb-1">
            <div className="w-2 h-2 rounded-full animate-pulse" style={{ background: "oklch(0.82 0.14 175)" }} />
            <span className="sys-id text-[0.6rem]">SYSTEM ACTIVE</span>
          </div>
          <div className="font-display font-bold text-white text-sm leading-tight">FLOW Agent OS</div>
          <div className="font-display text-xs mt-0.5" style={{ color: "oklch(0.82 0.14 175)" }}>
            Proof of System
          </div>
          <div className="text-xs text-muted-foreground mt-0.5">TPDS · Season One</div>
        </div>

        {/* Pipeline progress */}
        <div className="px-5 py-3 border-b border-white/[0.06]">
          <div className="flex items-center justify-between mb-2">
            <span className="sys-id text-[0.6rem]">PIPELINE PROGRESS</span>
            <span className="font-mono text-xs" style={{ color: "oklch(0.82 0.14 175)" }}>
              {completedPhases}/10
            </span>
          </div>
          <div className="h-1 rounded-full bg-white/[0.08] overflow-hidden">
            <motion.div
              className="h-full rounded-full"
              style={{ background: "oklch(0.82 0.14 175)" }}
              initial={{ width: 0 }}
              animate={{ width: `${(completedPhases / 10) * 100}%` }}
              transition={{ duration: 1, delay: 0.3 }}
            />
          </div>
        </div>

        {/* Nav */}
        <nav className="flex-1 overflow-y-auto py-3">
          {NAV_ITEMS.map((item) => (
            <button
              key={item.id}
              onClick={() => scrollTo(item.id)}
              className="w-full flex items-center gap-3 px-5 py-2.5 text-left transition-all group"
              style={{
                background: activeSection === item.id ? "oklch(0.82 0.14 175 / 0.08)" : "transparent",
                borderLeft: activeSection === item.id ? "2px solid oklch(0.82 0.14 175)" : "2px solid transparent",
              }}
            >
              <div className="flex-1 min-w-0">
                <div className="sys-id text-[0.58rem] mb-0.5">{item.sysId}</div>
                <div className={`text-xs font-medium truncate transition-colors ${activeSection === item.id ? "text-white" : "text-muted-foreground group-hover:text-white/70"}`}>
                  {item.label}
                </div>
              </div>
              {activeSection === item.id && (
                <ChevronRight size={10} style={{ color: "oklch(0.82 0.14 175)" }} />
              )}
            </button>
          ))}
        </nav>

        {/* Footer */}
        <div className="p-5 border-t border-white/[0.06]">
          <div className="text-xs text-muted-foreground">
            <div className="font-mono">v1.0 · 4/3/2026</div>
            <div className="mt-0.5">transformby10x.ai</div>
          </div>
        </div>
      </aside>

      {/* ── Main content ── */}
      <main ref={mainRef} className="flex-1 overflow-y-auto">

        {/* Hero */}
        <div className="relative overflow-hidden border-b border-white/[0.06]"
          style={{ minHeight: "280px" }}>
          <div
            className="absolute inset-0 bg-cover bg-center"
            style={{
              backgroundImage: `url(${IMGS.system})`,
              opacity: 0.18,
            }}
          />
          <div className="absolute inset-0 scanline pointer-events-none" />
          <div className="relative z-10 px-6 lg:px-10 py-12">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <div className="flex items-center gap-3 mb-4">
                <span className="badge-complete px-2 py-0.5 rounded text-xs font-mono font-medium inline-flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-current animate-pulse" />
                  PRODUCTION PACKAGE ACTIVE
                </span>
                <span className="px-2 py-0.5 rounded text-xs font-mono font-medium"
                  style={{ border: "1px solid oklch(1 0 0 / 0.15)", color: "oklch(0.7 0.005 240)" }}>
                  SEASON ONE
                </span>
              </div>
              <h1 className="font-display font-bold text-3xl lg:text-4xl text-white mb-2 leading-tight">
                THE PASSENGER<br />
                <span style={{ color: "oklch(0.82 0.14 175)" }}>DOESN'T SPEAK</span>
              </h1>
              <p className="text-sm text-muted-foreground max-w-xl leading-relaxed mb-6">
                Definitive spec lock for all public-facing copy and team operations.
                60% proof-of-system · 40% story. Publishing <strong className="text-white/70">April 3, 2026</strong>.
              </p>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                {[
                  { val: "4", label: "EPISODES" },
                  { val: "10", label: "PIPELINE PHASES" },
                  { val: "196+", label: "DELIVERABLES" },
                  { val: "1", label: "BUILD CYCLE" },
                ].map(({ val, label }) => (
                  <div key={label} className="sys-card p-3">
                    <div className="font-display font-bold text-2xl text-white">{val}</div>
                    <div className="sys-id mt-0.5">{label}</div>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>

        {/* ── Section 1: Proof of System ── */}
        <Section id="proof" sysId="SYS-001" title="Proof of System" bgImg={IMGS.ep01}>
          <div className="sys-card p-5">
            <p className="text-sm leading-relaxed text-foreground/85">
              <strong className="text-white">Proof of System</strong> is the verifiable demonstration of an orchestrated production infrastructure. Unlike simple asset creation, which produces one-off creative outputs, a Proof of System showcases a governed, repeatable pipeline that reliably transforms a locked set of inputs into a full suite of shippable, interdependent deliverables.
            </p>
            <div className="mt-4 pt-4 border-t border-white/[0.06] grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <div className="sys-id mb-2">INFRASTRUCTURE (THIS IS THE PRODUCT)</div>
                <ul className="space-y-1.5">
                  {["Pipeline architecture", "Orchestration engine", "Observability layer", "QC gates", "Governance framework"].map(item => (
                    <li key={item} className="flex items-center gap-2 text-xs text-foreground/75">
                      <Check size={10} style={{ color: "oklch(0.82 0.14 175)" }} className="flex-shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <div className="sys-id mb-2">ASSET CREATION (THIS IS THE EVIDENCE)</div>
                <ul className="space-y-1.5">
                  {["4-episode audio series", "Character voice renders", "Episode artwork", "Press kit", "Social asset suite"].map(item => (
                    <li key={item} className="flex items-center gap-2 text-xs text-muted-foreground">
                      <ArrowRight size={10} className="flex-shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </Section>

        {/* ── Section 2: Pipeline ── */}
        <Section id="pipeline" sysId="SYS-002" title="System Map — 10 Production Phases" bgImg={IMGS.ep03}>
          <div className="space-y-2">
            {PIPELINE_PHASES.map((phase, i) => (
              <PipelinePhase key={phase.id} phase={phase} index={i} />
            ))}
          </div>
        </Section>

        {/* ── Section 3: Terms ── */}
        <Section id="terms" sysId="SYS-003" title="Term Definitions">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
            {TERMS.map((term, i) => (
              <TermCard key={term.term} term={term} index={i} />
            ))}
          </div>
        </Section>

        {/* ── Section 4: Claims Audit ── */}
        <Section id="claims" sysId="SYS-004" title="Claims Audit" bgImg={IMGS.ep04}>
          <div className="space-y-3">
            {CLAIMS.map((claim, i) => (
              <motion.div
                key={claim.claim}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.06 }}
                className="sys-card p-4"
              >
                <div className="flex items-start justify-between gap-4 mb-2">
                  <div className="font-mono text-sm font-semibold text-white">{claim.claim}</div>
                  <StatusBadge status={claim.status} />
                </div>
                <p className="text-xs text-muted-foreground leading-relaxed">{claim.note}</p>
              </motion.div>
            ))}
          </div>
        </Section>

        {/* ── Section 5: Vocabulary Lock ── */}
        <Section id="vocab" sysId="SYS-005" title="Vocabulary Lock">
          <div className="flex gap-2 mb-4">
            {(["allowed", "forbidden"] as const).map(tab => (
              <button
                key={tab}
                onClick={() => setVocabTab(tab)}
                className="px-4 py-1.5 rounded text-xs font-mono font-medium transition-all"
                style={vocabTab === tab ? {
                  background: "oklch(0.82 0.14 175 / 0.15)",
                  color: "oklch(0.82 0.14 175)",
                  border: "1px solid oklch(0.82 0.14 175 / 0.4)",
                } : {
                  background: "transparent",
                  color: "oklch(0.55 0.01 240)",
                  border: "1px solid oklch(1 0 0 / 0.08)",
                }}
              >
                {tab === "allowed" ? "✓ ALLOWED" : "✗ FORBIDDEN"}
              </button>
            ))}
          </div>
          <AnimatePresence mode="wait">
            <motion.div
              key={vocabTab}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.15 }}
              className="grid grid-cols-2 sm:grid-cols-3 gap-2"
            >
              {(vocabTab === "allowed" ? VOCAB_ALLOWED : VOCAB_FORBIDDEN).map((word, i) => (
                <motion.div
                  key={word}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: i * 0.03 }}
                  className="sys-card px-3 py-2.5 flex items-center gap-2"
                >
                  {vocabTab === "allowed" ? (
                    <Check size={11} style={{ color: "oklch(0.75 0.18 150)" }} className="flex-shrink-0" />
                  ) : (
                    <X size={11} style={{ color: "oklch(0.75 0.22 25)" }} className="flex-shrink-0" />
                  )}
                  <span className="text-xs text-foreground/80">{word}</span>
                </motion.div>
              ))}
            </motion.div>
          </AnimatePresence>
        </Section>

        {/* ── Section 6: Teaser Thesis ── */}
        <Section id="thesis" sysId="SYS-006" title="Teaser Thesis" bgImg={IMGS.architect}>
          <div className="sys-card p-6 relative overflow-hidden">
            <div className="absolute top-0 left-0 right-0 h-px"
              style={{ background: "linear-gradient(90deg, oklch(0.82 0.14 175 / 0.8), transparent)" }} />
            <div className="flex items-start justify-between gap-4">
              <blockquote className="text-sm leading-relaxed text-foreground/85 italic max-w-2xl">
                This is not a story about AI. It's a story built by an orchestrated system. Every voice, every sound, every deliverable for the 4-episode series <em>The Passenger Doesn't Speak</em> was produced in a single, governed build cycle. The result is a proof of system, demonstrating an infrastructure that turns locked creative inputs into shippable, broadcast-quality outputs — reliably, repeatably, and without manual intervention.
              </blockquote>
              <CopyButton text="This is not a story about AI. It's a story built by an orchestrated system. Every voice, every sound, every deliverable for the 4-episode series The Passenger Doesn't Speak was produced in a single, governed build cycle. The result is a proof of system, demonstrating an infrastructure that turns locked creative inputs into shippable, broadcast-quality outputs — reliably, repeatably, and without manual intervention." />
            </div>
            <div className="mt-4 pt-4 border-t border-white/[0.06] flex flex-wrap gap-2">
              {["Infrastructure-first proof", "Suspense hook second", "No AI-tools-are-magic vibe"].map(tag => (
                <span key={tag} className="px-2 py-0.5 rounded text-xs font-mono"
                  style={{ background: "oklch(0.82 0.14 175 / 0.08)", color: "oklch(0.82 0.14 175 / 0.8)", border: "1px solid oklch(0.82 0.14 175 / 0.15)" }}>
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </Section>

        {/* ── Section 7: UI Proof Screens ── */}
        <Section id="ui" sysId="SYS-007" title="Top 3 UI Proof Screens" bgImg={IMGS.passenger}>
          <div className="space-y-3">
            {UI_SCREENS.map((screen, i) => (
              <motion.div
                key={screen.rank}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.08 }}
                className="sys-card p-4 flex gap-4"
              >
                <div className="flex-shrink-0 font-display font-bold text-3xl leading-none"
                  style={{ color: "oklch(0.82 0.14 175 / 0.25)" }}>
                  {screen.rank}
                </div>
                <div>
                  <div className="font-display font-semibold text-sm text-white mb-1">{screen.name}</div>
                  <p className="text-xs text-muted-foreground leading-relaxed">{screen.why}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </Section>

        {/* ── Section 8: Notion Workflow ── */}
        <Section id="workflow" sysId="SYS-008" title="Notion + Agent Workflow">
          <div className="space-y-4">
            {/* Objective */}
            <div className="sys-card p-4 flex items-start gap-3">
              <Info size={14} style={{ color: "oklch(0.82 0.14 175)" }} className="flex-shrink-0 mt-0.5" />
              <p className="text-sm text-foreground/80 leading-relaxed">
                This workflow removes you as the bottleneck. You add a task to a Notion database. The agent polls it every 15 minutes, executes, and returns results. Your only job is to add a row.
              </p>
            </div>

            {/* Components */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              <div className="sys-card p-4">
                <div className="sys-id mb-3">COMPONENT 1 — NOTION DATABASE</div>
                <div className="font-display font-semibold text-white text-sm mb-3">FLOW OS Task Queue</div>
                <div className="space-y-2">
                  {[
                    { field: "Task Name", type: "Title" },
                    { field: "Status", type: "Select: To Do / In Progress / Done / Error" },
                    { field: "Prompt", type: "Text — full task prompt" },
                    { field: "Assigned To", type: "Person — assign to Manus" },
                    { field: "Output", type: "Text — agent pastes results here" },
                    { field: "Last Updated", type: "Last Edited Time" },
                  ].map(({ field, type }) => (
                    <div key={field} className="flex items-start gap-2 text-xs">
                      <span className="font-mono font-medium text-white/70 flex-shrink-0 w-24">{field}</span>
                      <span className="text-muted-foreground">{type}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="sys-card p-4">
                <div className="sys-id mb-3">COMPONENT 2 — SCHEDULED AGENT</div>
                <div className="font-display font-semibold text-white text-sm mb-3">Manus — Runs every 15 min</div>
                <ol className="space-y-2.5">
                  {[
                    "Connect to Notion via API",
                    "Query for rows: Status = To Do, Assigned To = Manus",
                    "If task found → set Status to In Progress",
                    "Execute task exactly as written in Prompt field",
                    "Paste results into Output field",
                    "Set Status to Done or Error",
                  ].map((step, i) => (
                    <li key={i} className="flex items-start gap-2.5 text-xs text-muted-foreground">
                      <span className="font-mono flex-shrink-0 w-4 text-right"
                        style={{ color: "oklch(0.82 0.14 175)" }}>{i + 1}.</span>
                      {step}
                    </li>
                  ))}
                </ol>
              </div>
            </div>

            {/* Your role */}
            <div className="sys-card p-4"
              style={{ borderColor: "oklch(0.82 0.14 175 / 0.3)", background: "oklch(0.82 0.14 175 / 0.05)" }}>
              <div className="sys-id mb-2">YOUR ROLE</div>
              <div className="flex items-center gap-3">
                <div className="font-display font-bold text-2xl text-white">Add a row to Notion.</div>
                <span className="badge-complete px-2 py-0.5 rounded text-xs font-mono font-medium inline-flex items-center gap-1">
                  <Check size={10} /> That's it.
                </span>
              </div>
              <p className="text-xs text-muted-foreground mt-2">No copy/paste. No context-switching. No bottleneck. You become a project manager who assigns tasks to a queue. The agent handles execution and returns results.</p>
            </div>

            {/* Activation note */}
            <div className="sys-card p-4 flex items-start gap-3">
              <AlertTriangle size={14} className="flex-shrink-0 mt-0.5 text-amber-400" />
              <div className="text-xs text-muted-foreground">
                <strong className="text-white/70">To activate:</strong> Connect your Notion account. The agent will set up the database structure and the scheduled polling task in the same session.
              </div>
            </div>
          </div>
        </Section>

        {/* Footer */}
        <div className="border-t border-white/[0.06] px-6 lg:px-10 py-6 flex items-center justify-between">
          <div className="text-xs text-muted-foreground font-mono">
            Production Package v1.0 · Season One · Produced using AI infrastructure by transformby10x.ai
          </div>
          <div className="flex items-center gap-2">
            <div className="w-1.5 h-1.5 rounded-full animate-pulse" style={{ background: "oklch(0.82 0.14 175)" }} />
            <span className="sys-id text-[0.6rem]">SYSTEM ONLINE</span>
          </div>
        </div>

      </main>
    </div>
  );
}
