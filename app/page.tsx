"use client";

import { motion } from "framer-motion";
import {
  Sparkles,
  Brain,
  Database,
  FileText,
  ShieldCheck,
  ArrowRight,
  Zap,
  Wrench,
  BookOpen,
  Layers,
  HelpCircle,
  CheckCircle2,
} from "lucide-react";

const ease = [0.22, 1, 0.36, 1] as const;

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 16, filter: "blur(8px)" },
  animate: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 0.75, delay, ease },
  },
});

const section = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08 } },
};

const navItems = [
  { label: "Features", href: "#features" },
  { label: "How it works", href: "#how" },
  { label: "Roadmap", href: "#roadmap" },
  { label: "FAQ", href: "#faq" },
];

export default function Home() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-zinc-950 text-white">
      {/* Background */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -top-24 left-1/2 h-[420px] w-[820px] -translate-x-1/2 rounded-full bg-fuchsia-500/20 blur-3xl" />
        <div className="absolute top-40 left-[-140px] h-[420px] w-[420px] rounded-full bg-cyan-400/15 blur-3xl" />
        <div className="absolute bottom-[-180px] right-[-160px] h-[520px] w-[520px] rounded-full bg-indigo-500/20 blur-3xl" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(255,255,255,0.08),transparent_55%)]" />
        <div className="absolute inset-0 opacity-[0.06] [background-image:linear-gradient(to_right,rgba(255,255,255,0.25)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.25)_1px,transparent_1px)] [background-size:72px_72px]" />
      </div>

      {/* Header */}
      <header className="relative mx-auto flex max-w-6xl items-center justify-between px-6 py-6">
        <div className="flex items-center gap-3">
          <div className="grid h-10 w-10 place-items-center rounded-2xl bg-white/10 ring-1 ring-white/15">
            <Sparkles className="h-5 w-5 text-white" />
          </div>
          <div className="leading-tight">
            <div className="text-sm font-semibold tracking-tight">
              Resonance Intel
            </div>
            <div className="text-xs text-white/60">
              Conversational Intelligence Platform
            </div>
          </div>
        </div>

        <nav className="hidden items-center gap-2 md:flex">
          {navItems.map((i) => (
            <a
              key={i.href}
              href={i.href}
              className="rounded-xl px-3 py-2 text-sm text-white/70 hover:text-white hover:bg-white/5"
            >
              {i.label}
            </a>
          ))}
          <a
            href="mailto:hello@resonanceintel.app?subject=Resonance%20Early%20Access"
            className="ml-2 rounded-xl bg-white/10 px-4 py-2 text-sm font-semibold text-white ring-1 ring-white/15 hover:bg-white/15"
          >
            Early access
          </a>
        </nav>

        <a
          href="mailto:hello@resonanceintel.app"
          className="md:hidden rounded-xl bg-white/10 px-4 py-2 text-sm font-semibold text-white ring-1 ring-white/15 hover:bg-white/15"
        >
          Contact
        </a>
      </header>

      {/* Hero */}
      <section className="relative mx-auto max-w-6xl px-6 pb-16 pt-10 sm:pt-14">
        <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
          <motion.div initial="hidden" animate="show" variants={section}>
            <motion.div
              {...fadeUp(0.0)}
              className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-xs text-white/80 ring-1 ring-white/15"
            >
              <span className="inline-flex h-2 w-2 rounded-full bg-amber-300 shadow-[0_0_18px_rgba(253,230,138,0.55)]" />
              Under construction • Private beta in progress
            </motion.div>

            <motion.h1
              {...fadeUp(0.08)}
              className="mt-6 text-4xl font-extrabold tracking-tight sm:text-5xl"
            >
              A chat-first AI that{" "}
              <span className="bg-gradient-to-r from-cyan-300 via-fuchsia-300 to-indigo-300 bg-clip-text text-transparent">
                reasons over your data
              </span>{" "}
              — not just your words.
            </motion.h1>

            <motion.p
              {...fadeUp(0.16)}
              className="mt-5 max-w-xl text-lg leading-7 text-white/70"
            >
              Resonance Intel helps you analyze CSV/JSON, explain insights,
              detect anomalies, and turn questions into decisions. Built as a
              modular platform to connect with databases and APIs next.
            </motion.p>

            <motion.div
              {...fadeUp(0.24)}
              className="mt-8 flex flex-wrap items-center gap-3"
            >
              <a
                href="mailto:hello@resonanceintel.app?subject=Resonance%20Early%20Access"
                className="group inline-flex items-center gap-2 rounded-2xl bg-white px-5 py-3 text-sm font-semibold text-zinc-950 hover:bg-white/90"
              >
                Request Early Access
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </a>

              <a
                href="#features"
                className="inline-flex items-center gap-2 rounded-2xl bg-white/10 px-5 py-3 text-sm font-semibold text-white ring-1 ring-white/15 hover:bg-white/15"
              >
                Explore Features
              </a>

              <span className="text-xs text-white/50">
                Email:{" "}
                <span className="text-white/70">hello@resonanceintel.app</span>
              </span>
            </motion.div>

            <motion.div
              {...fadeUp(0.32)}
              className="mt-10 flex flex-wrap gap-3 text-xs text-white/60"
            >
              <Badge icon={ShieldCheck} text="Privacy-aware by design" />
              <Badge icon={Brain} text="Reasoning + explanations" />
              <Badge icon={Zap} text="Fast, tool-based answers" />
            </motion.div>
          </motion.div>

          {/* Right: Preview + trust */}
          <motion.div
            {...fadeUp(0.12)}
            className="relative"
            initial={{ opacity: 0, y: 18, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.8, ease, delay: 0.12 }}
          >
            <div className="absolute -inset-2 rounded-[28px] bg-gradient-to-r from-cyan-400/20 via-fuchsia-400/20 to-indigo-400/20 blur-xl" />
            <div className="relative rounded-[28px] border border-white/10 bg-zinc-900/40 p-5 shadow-[0_30px_140px_rgba(0,0,0,0.55)] backdrop-blur">
              <div className="flex items-center justify-between">
                <div className="text-sm font-semibold text-white/90">
                  Resonance Preview
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="h-2 w-2 rounded-full bg-white/30" />
                  <span className="h-2 w-2 rounded-full bg-white/30" />
                  <span className="h-2 w-2 rounded-full bg-white/30" />
                </div>
              </div>

              <div className="mt-4 rounded-2xl bg-black/25 p-4 ring-1 ring-white/10">
                <div className="flex items-center justify-between">
                  <div className="text-xs text-white/60">
                    Dataset: <span className="text-white/80">metrics.csv</span>
                  </div>
                  <div className="text-xs text-emerald-300/80">
                    Ready • CSV/JSON
                  </div>
                </div>

                <div className="mt-4 space-y-3">
                  <ChatBubble
                    role="user"
                    text="What changed this week? Summarize and flag anomalies."
                  />
                  <ChatBubble
                    role="assistant"
                    text="I see a steady upward trend with a sharp spike on Jan 07. The spike aligns with one segment driving 42% of activity. Want a breakdown by region or product?"
                  />
                </div>

                <motion.div
                  className="mt-4 h-2 w-full overflow-hidden rounded-full bg-white/10"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.35 }}
                >
                  <motion.div
                    className="h-full w-1/3 rounded-full bg-gradient-to-r from-cyan-300 via-fuchsia-300 to-indigo-300"
                    animate={{ x: ["-40%", "220%"] }}
                    transition={{
                      repeat: Infinity,
                      duration: 2.2,
                      ease: "easeInOut",
                    }}
                  />
                </motion.div>
              </div>

              <div className="mt-4 grid grid-cols-3 gap-3">
                <MiniStat label="Mode" value="Private beta" />
                <MiniStat label="Focus" value="Accuracy" />
                <MiniStat label="Next" value="DB connectors" />
              </div>

              <div className="mt-4 text-xs text-white/50">
                *Preview UI only — v1 focuses on correct reasoning and clear
                explanations.
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="relative mx-auto max-w-6xl px-6 pb-16">
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-80px" }}
          variants={section}
        >
          <motion.h2
            {...fadeUp(0.0)}
            className="text-2xl font-bold tracking-tight"
          >
            Features
          </motion.h2>
          <motion.p
            {...fadeUp(0.08)}
            className="mt-3 max-w-2xl text-white/70"
          >
            Built as a reasoning layer — explainable, tool-driven, and designed
            to integrate with real systems.
          </motion.p>

          <motion.div
            {...fadeUp(0.16)}
            className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
          >
            <FeatureCard
              icon={Brain}
              title="Reasoning-first answers"
              desc="Clear assumptions, step-by-step explanations, and actionable next questions."
            />
            <FeatureCard
              icon={FileText}
              title="Chat with CSV / JSON"
              desc="Upload data, ask questions, compare segments, and summarize patterns."
            />
            <FeatureCard
              icon={Zap}
              title="Anomaly signals"
              desc="Flag spikes, sudden drops, and unusual behavior with explainable context."
            />
            <FeatureCard
              icon={Database}
              title="Connectors (coming soon)"
              desc="Snowflake, Postgres, logs, and APIs — integrated via a modular connector layer."
            />
            <FeatureCard
              icon={Layers}
              title="Reusable intelligence"
              desc="Save sessions, reuse prompts, and standardize analysis workflows."
            />
            <FeatureCard
              icon={ShieldCheck}
              title="Privacy-aware design"
              desc="Minimize sensitive exposure by using summaries/tool outputs instead of raw dumps."
            />
          </motion.div>

          <motion.div {...fadeUp(0.22)} className="mt-10 grid gap-4 lg:grid-cols-3">
            <InfoCard
              icon={BookOpen}
              title="Use cases"
              items={[
                "Analyst: explain trends and key drivers",
                "Engineer: investigate spikes and anomalies",
                "Founder: turn metrics into decisions",
              ]}
            />
            <InfoCard
              icon={Wrench}
              title="What’s included in v1"
              items={[
                "CSV/JSON upload + profiling",
                "Summaries and comparisons",
                "Anomaly flagging (basic)",
              ]}
            />
            <InfoCard
              icon={ShieldCheck}
              title="Trust & safety"
              items={[
                "No medical/legal guarantees",
                "User controls what is uploaded",
                "Clear limitations and transparency",
              ]}
            />
          </motion.div>
        </motion.div>
      </section>

      {/* How it works */}
      <section id="how" className="relative mx-auto max-w-6xl px-6 pb-16">
        <div className="rounded-[28px] border border-white/10 bg-white/5 p-8 backdrop-blur">
          <h2 className="text-2xl font-bold tracking-tight">How it works</h2>
          <p className="mt-3 max-w-3xl text-white/70">
            Resonance uses a tool-driven approach: your data is profiled, tools
            compute the numbers, and the model explains results clearly.
          </p>

          <div className="mt-8 grid gap-4 md:grid-cols-3">
            <Step
              n="01"
              title="Upload"
              desc="Upload CSV/JSON. Resonance builds a schema + dataset profile."
            />
            <Step
              n="02"
              title="Ask"
              desc="Ask questions in chat. Resonance selects tools as needed."
            />
            <Step
              n="03"
              title="Explain"
              desc="Get results with reasoning, anomalies, and next-step suggestions."
            />
          </div>
        </div>
      </section>

      {/* Roadmap */}
      <section id="roadmap" className="relative mx-auto max-w-6xl px-6 pb-16">
        <h2 className="text-2xl font-bold tracking-tight">Roadmap</h2>
        <p className="mt-3 max-w-2xl text-white/70">
          Shipping in phases — stable foundations first, then connectors and
          advanced intelligence.
        </p>

        <div className="mt-8 grid gap-4 md:grid-cols-3">
          <RoadmapCard
            title="Now (Private beta)"
            items={[
              "Landing + early access",
              "CSV/JSON chat",
              "Basic anomaly flags",
            ]}
            status="active"
          />
          <RoadmapCard
            title="Next"
            items={[
              "Database connectors (Postgres)",
              "Chart-ready outputs",
              "Session + workspace saving",
            ]}
            status="next"
          />
          <RoadmapCard
            title="Later"
            items={[
              "Snowflake connector",
              "Enterprise policies",
              "Audit logs + admin controls",
            ]}
            status="later"
          />
        </div>
      </section>

      {/* CTA */}
      <section id="early-access" className="relative mx-auto max-w-6xl px-6 pb-20">
        <div className="relative overflow-hidden rounded-[28px] border border-white/10 bg-white/5 p-8 backdrop-blur">
          <div className="absolute -right-24 -top-24 h-72 w-72 rounded-full bg-cyan-300/10 blur-3xl" />
          <div className="absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-fuchsia-300/10 blur-3xl" />

          <div className="relative flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h3 className="text-xl font-bold">Request early access</h3>
              <p className="mt-2 max-w-2xl text-sm text-white/70">
                Send a quick note about your use case. Early users will get
                private beta access as Resonance v1 ships.
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              <a
                href="mailto:hello@resonanceintel.app?subject=Resonance%20Early%20Access"
                className="group inline-flex items-center gap-2 rounded-2xl bg-white px-5 py-3 text-sm font-semibold text-zinc-950 hover:bg-white/90"
              >
                Email for access
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </a>

              <a
                href="#policies"
                className="inline-flex items-center gap-2 rounded-2xl bg-white/10 px-5 py-3 text-sm font-semibold text-white ring-1 ring-white/15 hover:bg-white/15"
              >
                Policies
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="relative mx-auto max-w-6xl px-6 pb-16">
        <h2 className="text-2xl font-bold tracking-tight">FAQ</h2>

        <div className="mt-8 grid gap-4 md:grid-cols-2">
          <Faq
            q="Is Resonance production-ready?"
            a="Not yet — it’s in private beta. The focus is correctness, reliability, and a clean foundation before public launch."
          />
          <Faq
            q="Can I upload sensitive data?"
            a="Avoid uploading sensitive personal data during beta. Production policies will include stronger controls and clearer retention practices."
          />
          <Faq
            q="What will it support beyond files?"
            a="Next: Postgres + APIs. Then: Snowflake and enterprise integrations."
          />
          <Faq
            q="How do I get early access?"
            a="Email hello@resonanceintel.app with subject “Resonance Early Access” and your use case."
          />
        </div>
      </section>

      {/* Policies footer */}
      <footer
        id="policies"
        className="relative mx-auto max-w-6xl px-6 pb-10"
      >
        <div className="rounded-2xl border border-white/10 bg-white/5 p-6 text-sm text-white/70">
          <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
            <div className="text-white/60">
              © {new Date().getFullYear()} Resonance Intel • resonanceintel.app
            </div>

            <div className="flex flex-wrap gap-4">
              {/* These are placeholders now; later we’ll create real pages */}
              <a className="hover:text-white" href="/privacy">
                Privacy Policy
              </a>
              <a className="hover:text-white" href="/terms">
                Terms of Service
              </a>
              <a className="hover:text-white" href="/security">
                Security
              </a>
              <a className="hover:text-white" href="mailto:hello@resonanceintel.app">
                Contact
              </a>
            </div>
          </div>

          <div className="mt-4 text-xs text-white/45">
            Disclaimer: Resonance provides informational outputs and may be
            inaccurate. Do not use it as a substitute for professional advice.
          </div>
        </div>
      </footer>
    </main>
  );
}

function Badge({ icon: Icon, text }: { icon: any; text: string }) {
  return (
    <div className="inline-flex items-center gap-2 rounded-xl bg-white/5 px-3 py-2 ring-1 ring-white/10">
      <Icon className="h-4 w-4 text-white/70" />
      <span>{text}</span>
    </div>
  );
}

function FeatureCard({
  icon: Icon,
  title,
  desc,
}: {
  icon: any;
  title: string;
  desc: string;
}) {
  return (
    <div className="group rounded-2xl border border-white/10 bg-white/5 p-5 shadow-[0_30px_90px_rgba(0,0,0,0.30)] transition hover:bg-white/10">
      <div className="flex items-center gap-3">
        <div className="grid h-10 w-10 place-items-center rounded-xl bg-white/10 ring-1 ring-white/15">
          <Icon className="h-5 w-5 text-white/80" />
        </div>
        <div className="text-sm font-semibold">{title}</div>
      </div>
      <p className="mt-3 text-sm leading-6 text-white/70">{desc}</p>
    </div>
  );
}

function InfoCard({
  icon: Icon,
  title,
  items,
}: {
  icon: any;
  title: string;
  items: string[];
}) {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
      <div className="flex items-center gap-3">
        <div className="grid h-10 w-10 place-items-center rounded-xl bg-white/10 ring-1 ring-white/15">
          <Icon className="h-5 w-5 text-white/80" />
        </div>
        <div className="text-sm font-semibold">{title}</div>
      </div>
      <ul className="mt-4 space-y-2 text-sm text-white/70">
        {items.map((it) => (
          <li key={it} className="flex gap-2">
            <CheckCircle2 className="mt-0.5 h-4 w-4 text-emerald-300/80" />
            <span>{it}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function Step({ n, title, desc }: { n: string; title: string; desc: string }) {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
      <div className="text-xs text-white/50">{n}</div>
      <div className="mt-2 text-base font-semibold">{title}</div>
      <div className="mt-2 text-sm text-white/70 leading-6">{desc}</div>
    </div>
  );
}

function RoadmapCard({
  title,
  items,
  status,
}: {
  title: string;
  items: string[];
  status: "active" | "next" | "later";
}) {
  const badge =
    status === "active"
      ? "bg-emerald-300/15 text-emerald-200 ring-emerald-300/20"
      : status === "next"
      ? "bg-amber-300/15 text-amber-200 ring-amber-300/20"
      : "bg-white/10 text-white/70 ring-white/15";

  const badgeText =
    status === "active" ? "In progress" : status === "next" ? "Planned" : "Future";

  return (
    <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
      <div className="flex items-center justify-between gap-3">
        <div className="text-base font-semibold">{title}</div>
        <div className={`rounded-full px-3 py-1 text-xs ring-1 ${badge}`}>
          {badgeText}
        </div>
      </div>
      <ul className="mt-4 space-y-2 text-sm text-white/70">
        {items.map((it) => (
          <li key={it} className="flex items-start gap-2">
            <span className="mt-2 h-1.5 w-1.5 rounded-full bg-white/40" />
            <span>{it}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function Faq({ q, a }: { q: string; a: string }) {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
      <div className="flex items-start gap-3">
        <div className="grid h-10 w-10 place-items-center rounded-xl bg-white/10 ring-1 ring-white/15">
          <HelpCircle className="h-5 w-5 text-white/80" />
        </div>
        <div>
          <div className="text-sm font-semibold">{q}</div>
          <div className="mt-2 text-sm leading-6 text-white/70">{a}</div>
        </div>
      </div>
    </div>
  );
}

function ChatBubble({ role, text }: { role: "user" | "assistant"; text: string }) {
  const isUser = role === "user";
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.55, ease }}
      className={`flex ${isUser ? "justify-end" : "justify-start"}`}
    >
      <div
        className={[
          "max-w-[88%] rounded-2xl px-4 py-3 text-sm leading-6 ring-1",
          isUser
            ? "bg-white text-zinc-950 ring-white/20"
            : "bg-white/5 text-white ring-white/10",
        ].join(" ")}
      >
        {text}
      </div>
    </motion.div>
  );
}

function MiniStat({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
      <div className="text-xs text-white/60">{label}</div>
      <div className="mt-1 text-sm font-semibold text-white/90">{value}</div>
    </div>
  );
}
