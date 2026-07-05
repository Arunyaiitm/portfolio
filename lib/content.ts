/**
 * lib/content.ts
 * Every word on the site lives here. Edit copy without touching components.
 * In Phase 2, parts of this file get replaced by live API data.
 */

export const site = {
  name: "Ananya",
  role: "Predoctoral Research Fellow · Stanford Graduate School of Business",
  email: "you@example.com", // TODO: replace
  github: "https://github.com/yourhandle", // TODO: replace
  linkedin: "https://linkedin.com/in/yourhandle", // TODO: replace
  scholar: "https://scholar.google.com", // TODO: replace
};

/** The deposition: pairs of (self-report claim, behavioral correction). */
export const deposition = [
  {
    claim: "I'm good with large language models.",
    correction:
      "I closed the quality gap between a frontier model and a model ~20× cheaper on a production pipeline through systematic prompt-tuning, matching the expensive model's output structure on the metrics that mattered.",
    cite: "EXHIBIT A",
  },
  {
    claim: "I'm a strong engineer.",
    correction:
      "I designed and shipped a multi-service research platform — agentic pipelines, a privacy-preserving de-identification layer with per-tenant key isolation, and evaluation infrastructure that benchmarks models across databases.",
    cite: "EXHIBIT A",
  },
  {
    claim: "I care about how organizations really work.",
    correction:
      "I reconstruct latent org structure from millions of workplace communication events — reading who actually collaborates with whom, not who the org chart says should.",
    cite: "INSTRUMENT",
  },
  {
    claim: "And I'm passionate about research.",
    correction:
      "I ran a self-initiated multi-agent study on moral reasoning in seven LLMs, wrote it up as a full paper, and submitted separate theoretical work on LLM action bias to a preprint register — none of it assigned.",
    cite: "EXHIBITS B, C",
  },
];

/** Ambient trace-log ticker under the hero. Pure flavor; replace with real events in Phase 2. */
export const traceLog = [
  "trace: pipeline v4 run complete — 0 schema violations",
  "trace: de-identification pass — 100% entities masked",
  "trace: eval harness — 2 models, 6 databases, head-to-head",
  "trace: cost/run ↓ 80% after prompt-tuning experiment",
  "trace: workstream tree rebuilt bottom-up",
  "trace: 7 models × 12 moral scenarios × 2 languages",
  "trace: badminton W — behavioral, not self-reported",
  "trace: org map regenerated from message traces",
];

export type Exhibit = {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  body: string[];
  finding: string;
  custody: { k: string; v: string }[];
};

export const exhibits: Exhibit[] = [
  {
    id: "EXHIBIT A",
    slug: "orgapp",
    title: "OrgApp — reading organizations by their traces",
    subtitle:
      "Organizational intelligence platform · Stanford GSB, with Prof. Julien Clement",
    body: [
      "The claim organizations make: the org chart. What their behavior says: millions of Slack messages. OrgApp ingests workplace communication, de-identifies it, and reconstructs the latent structure — real workstreams, real decision paths, real collaboration networks — from behavioral traces alone.",
      "I own the platform end to end: the agentic extraction pipeline with a bottom-up workstream tree builder, a Presidio-based de-identification layer with per-tenant KMS isolation, and multi-database evaluation infrastructure for head-to-head model benchmarking.",
    ],
    finding:
      "A systematic prompt-tuning experiment let a ~20× cheaper model match the frontier model's org-map structure on key metrics — turning the pipeline from a demo into something economically deployable.",
    custody: [
      { k: "Pipeline", v: "multi-stage agentic LLM extraction" },
      { k: "Privacy", v: "Presidio + per-tenant KMS" },
      { k: "Infra", v: "GCP · Cloud Run · FastAPI · Postgres" },
      { k: "Eval", v: "multi-DB model benchmarking harness" },
      {
        k: "Recognition",
        v: "Grand Finalist, HAI × Google DeepMind AI for Organizations Grand Challenge",
      },
    ],
  },
  {
    id: "EXHIBIT B",
    slug: "agency-collapse",
    title: "Agency Collapse — why LLMs always want to act",
    subtitle:
      "Theoretical paper on action bias in language models · submitted to preprint register",
    body: [
      "Ask a model whether the hero should intervene, and it almost always says yes. LLMs systematically overpredict action over restraint — a pattern I call Homo Heroicus. The paper traces the bias to an asymmetry in training data: stories about people who did something vastly outnumber stories about people who wisely didn't.",
      "The result matters for anyone deploying LLMs as advisors, agents, or decision-support: a model with a structural bias toward \u201cdo something\u201d is a dangerous counselor for decisions where restraint is optimal.",
    ],
    finding:
      "Language models don't just narrate unreliably — they inherit humanity's bias for tellable stories, and tellable stories are stories of action.",
    custody: [
      { k: "Type", v: "solo theoretical paper" },
      { k: "Origin", v: "doctoral seminar, Stanford GSB" },
      { k: "Status", v: "submitted to preprint register" },
      { k: "Thread", v: "unreliable-narrator hypothesis" },
    ],
  },
  {
    id: "EXHIBIT C",
    slug: "moral-dumbfounding",
    title: "Moral dumbfounding in machines",
    subtitle:
      "Empirical study · 7 models × 12 scenarios × 2 languages · multi-agent pipeline",
    body: [
      "Humans famously hold moral judgments they can't justify — \u201cit's just wrong.\u201d Do models? I built an Arguer / Neutralizer / Observer multi-agent pipeline that systematically dismantles a model's stated reasons, then watches whether the judgment survives.",
      "That finding is the thesis in miniature: what looked like a stable moral self-report was an artifact of the language it was performed in. The narrator, again, was unreliable.",
    ],
    finding:
      "Models split cleanly into utilitarian and intuitive reasoners — and one model's apparent moral conviction in English collapsed entirely in Hindi, unmasking it as discourse mimicry rather than genuine moral persistence.",
    custody: [
      { k: "Scale", v: "7 models, 12 scenarios, EN + HI" },
      { k: "Method", v: "adversarial multi-agent probing" },
      { k: "Artifacts", v: "full paper, verified citations, figures from raw runs" },
      { k: "Venue", v: "graduate coursework, Stanford" },
    ],
  },
];

export const record = [
  {
    when: "B.Tech, CS",
    title: "IIT Bhilai — Computer Science",
    body: "Where the engineering reflexes were built: systems, databases, and the habit of not believing a result until the pipeline reproduces it.",
  },
  {
    when: "Industry",
    title: "Google DeepMind",
    body: "Frontier-lab exposure to how large models are actually built and evaluated — the experience that made \u201cLLM expertise\u201d a practiced verb rather than a résumé noun.",
  },
  {
    when: "Now",
    title: "Stanford GSB — Predoctoral Research Fellow",
    body: "Building OrgApp with Prof. Julien Clement; running the full research stack from theory to Cloud Run. Also: onboarding and mentoring a team of research assistants, because infrastructure includes people.",
  },
  {
    when: "Next",
    title: "PhD — computational social science × LLMs",
    body: "Applying fall 2026. The agenda: make the unreliable-narrator hypothesis a measurement paradigm — for organizations, for models, and for the people inside both.",
  },
];

export const offRecord = [
  {
    say: "\u201cMy personality is Michael Scott plus Sheldon plus Hermione.\u201d",
    doo: "Observed: makes the joke and footnotes it and has already read the citation. The self-report, for once, replicates.",
  },
  {
    say: "\u201cI'm competitive, but in a healthy way.\u201d",
    doo: "Observed: competitive badminton, a disciplined push/pull/legs split, and a documented history of turning \u201cclose the gap with the expensive model\u201d into a personal vendetta.",
  },
  {
    say: "\u201cI have hobbies outside work.\u201d",
    doo: "Observed: fiction and biography on the shelf, journals actually written in, trails actually hiked, and new sports adopted at a rate the evaluation harness would flag as an outlier.",
  },
];
