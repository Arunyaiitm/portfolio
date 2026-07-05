/**
 * lib/cases.ts
 * Full case-file content for /evidence/[slug] pages.
 * Each case follows the same narrative spine:
 * brief → problem → approach → what failed → what held up → so what.
 */

export type CaseSection = {
  kicker: string;
  heading: string;
  paras: string[];
  pull?: string; // optional highlighted pull-finding
};

export type CaseStudy = {
  slug: string;
  id: string; // EXHIBIT A/B/C
  title: string;
  subtitle: string;
  status: string;
  brief: string;
  facts: { k: string; v: string }[];
  sections: CaseSection[];
  hasArchitecture?: boolean;
};

export const cases: CaseStudy[] = [
  {
    slug: "orgapp",
    id: "EXHIBIT A",
    title: "OrgApp — reading organizations by their traces",
    subtitle:
      "Organizational intelligence platform · Stanford GSB, with Prof. Julien Clement",
    status: "Active — in production research use",
    brief:
      "Organizations describe themselves with org charts. Their behavior describes them with millions of messages. OrgApp ingests workplace communication, de-identifies it, and reconstructs the latent structure — real workstreams, real decision paths, real collaboration networks — from behavioral traces alone.",
    facts: [
      { k: "Role", v: "platform owner — architecture to deployment" },
      { k: "Stack", v: "GCP · Cloud Run · FastAPI · Postgres · agentic LLM pipeline" },
      { k: "Privacy", v: "Presidio de-identification + per-tenant KMS" },
      { k: "Recognition", v: "Grand Finalist, HAI × Google DeepMind Grand Challenge" },
    ],
    hasArchitecture: true,
    sections: [
      {
        kicker: "The problem",
        heading: "Self-reports don't scale — and they lie",
        paras: [
          "Organizational research has a measurement problem. Surveys and interviews are self-reports: expensive, sparse, and systematically biased toward how people believe they work. Meanwhile, the richest behavioral dataset in any modern organization — its communication exhaust — sits unread, because reading it raises two hard problems at once: privacy and structure.",
          "OrgApp treats both as engineering problems. Privacy first: raw communication never reaches a model without passing through a de-identification layer. Structure second: an agentic pipeline turns unstructured traces into a queryable map of workstreams, decisions, and collaboration ties.",
        ],
      },
      {
        kicker: "The approach",
        heading: "A pipeline that earns trust before it earns insight",
        paras: [
          "Data enters through connectors (Slack, meeting transcripts), gets entity-masked by a Presidio-based de-identification pass with per-tenant key isolation, and only then flows into the extraction pipeline. The pipeline builds bottom-up: individual events are classified, clustered into workstreams, and assembled into a tree of what the organization is actually doing — with every claim traceable back to the events that support it.",
          "The output is an organizational map that no one self-reported: who actually collaborates with whom, where decisions actually happen, and which workstreams quietly consume the most attention.",
        ],
        pull: "Every claim in the map is traceable to the behavioral events that support it — the same evidentiary standard this website holds itself to.",
      },
      {
        kicker: "What failed first",
        heading: "The demo that was too expensive to be real",
        paras: [
          "The first working pipeline ran on a frontier model and produced beautiful org maps at a cost per run that made deployment a fantasy. The obvious move — swap in a cheaper model — produced maps that looked plausible and were structurally wrong: workstreams over-merged, decision paths hallucinated.",
          "The fix wasn't a bigger model; it was a measurement harness. I built evaluation infrastructure that benchmarks models head-to-head across databases, then ran a systematic prompt-tuning experiment against it. Iterating prompts against measured structure — not vibes — closed the gap.",
        ],
      },
      {
        kicker: "What held up",
        heading: "Frontier structure at a fraction of the cost",
        paras: [
          "The tuned lightweight model matched the frontier model's org-map structure on the metrics that mattered, cutting cost per pipeline run by roughly 80%. That single result changed OrgApp's category: from a research demo to something economically deployable at organizational scale.",
          "The evaluation harness outlived the experiment. It now runs continuously as the pipeline evolves — because a system that measures unreliable narrators should not itself be evaluated by intuition.",
        ],
        pull: "Cost per run down ~80%, structure quality held — the difference between a demo and a deployable system.",
      },
      {
        kicker: "So what",
        heading: "A system of record for how organizations actually behave",
        paras: [
          "The long game: organizations already have systems of record for code (GitHub) and customers (Salesforce). OrgApp is a bet that they need one for decisions and collaboration — built on behavioral traces, with privacy engineered in rather than promised.",
          "For my research agenda, it's the instrument that makes the unreliable-narrator hypothesis testable at scale: for the first time, self-reported structure and behaviorally-revealed structure can be compared on the same organization, longitudinally.",
        ],
      },
    ],
  },
  {
    slug: "agency-collapse",
    id: "EXHIBIT B",
    title: "Agency Collapse — why LLMs always want to act",
    subtitle: "Theoretical paper on action bias in language models",
    status: "Submitted to preprint register",
    brief:
      "Ask a model whether the hero should intervene, and it almost always says yes. This paper names the pattern — Homo Heroicus — and traces it to an asymmetry in what humanity writes down: stories about people who did something vastly outnumber stories about people who wisely didn't.",
    facts: [
      { k: "Type", v: "solo theoretical paper" },
      { k: "Origin", v: "doctoral seminar, Stanford GSB" },
      { k: "Status", v: "submitted to preprint register" },
      { k: "Thread", v: "unreliable-narrator hypothesis" },
    ],
    sections: [
      {
        kicker: "The claim",
        heading: "Training data has a survivorship bias for action",
        paras: [
          "Narratives are selected for tellability, and tellability favors agents who act. The corpus a language model learns from therefore over-represents intervention and under-represents wise restraint — not because restraint is rarer in life, but because it's rarer in text.",
          "The paper formalizes this as agency collapse: when asked to advise, predict, or role-play decision-makers, models systematically overweight action over inaction relative to what the decision context warrants.",
        ],
        pull: "Models don't just narrate unreliably — they inherit humanity's bias for tellable stories, and tellable stories are stories of action.",
      },
      {
        kicker: "Why it matters",
        heading: "A dangerous counselor for restraint-optimal decisions",
        paras: [
          "Organizations increasingly put LLMs in advisory loops: strategy questions, escalation decisions, investment memos. Many of those decisions are restraint-optimal — the right answer is to wait, decline, or do nothing. A model with a structural bias toward \u201cdo something\u201d degrades exactly those calls, and it does so fluently and confidently.",
          "The contribution is a mechanism, not just a measurement: locating the bias in narrative selection pressure makes predictions about where it should be strongest — and connects LLM behavior to a century of organizational research on action bias in human managers.",
        ],
      },
    ],
  },
  {
    slug: "moral-dumbfounding",
    id: "EXHIBIT C",
    title: "Moral dumbfounding in machines",
    subtitle: "Empirical study · 7 models × 12 scenarios × 2 languages",
    status: "Full paper — graduate coursework, Stanford",
    brief:
      "Humans famously hold moral judgments they can't justify — \u201cit's just wrong.\u201d Do models? A multi-agent pipeline systematically dismantles a model's stated reasons for a moral judgment, then watches whether the judgment survives the demolition.",
    facts: [
      { k: "Scale", v: "7 models · 12 scenarios · EN + HI" },
      { k: "Method", v: "adversarial multi-agent probing" },
      { k: "Architecture", v: "Arguer / Neutralizer / Observer / Router" },
      { k: "Artifacts", v: "full paper, figures generated from raw runs" },
    ],
    sections: [
      {
        kicker: "The method",
        heading: "An adversarial pipeline for interrogating conviction",
        paras: [
          "Each trial pits agents against each other: an Arguer elicits the model's moral judgment and its reasons; a Neutralizer constructs counter-scenarios that surgically remove each stated reason; an Observer classifies whether the judgment persists, collapses, or goes dumbfounded — maintained without justification.",
          "Running the full factorial — seven models, twelve scenarios, two languages — turns a philosophy-seminar question into a measurable behavioral phenotype.",
        ],
      },
      {
        kicker: "The findings",
        heading: "Two kinds of moral reasoner, and one unmasking",
        paras: [
          "Models split cleanly into utilitarian reasoners, whose judgments update when reasons are neutralized, and intuitive reasoners, whose judgments persist past their own justifications — machine dumbfounding.",
          "The sharpest result came from the language manipulation: one model's apparently firm moral conviction in English collapsed entirely in Hindi. What looked like stable moral judgment was discourse mimicry — a self-report artifact of the language it was performed in. The narrator, again, was unreliable.",
        ],
        pull: "A model's moral conviction that vanishes in translation was never conviction — it was a self-report artifact. The thesis in miniature.",
      },
    ],
  },
];

export function getCase(slug: string) {
  return cases.find((c) => c.slug === slug);
}
