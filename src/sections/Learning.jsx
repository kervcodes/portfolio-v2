// ─────────────────────────────────────────────────────────────────────────────
// Learning.jsx — Current projects
//
// HOW TO UPDATE AS YOU PROGRESS:
//   1. In PROJECTS, update `status` and check off `milestones`.
//   2. When a project ships, move its entry to SHIPPED and check every
//      milestone. Both lists render through the same ProjectCard.
//
// Each `id` must match a `slug` in src/data/projects.js — the card links to
// that case study and pairs with its header during the page turn.
//
// NOTE: product names stay out of this file until domains and trademarks are
// secured.
// ─────────────────────────────────────────────────────────────────────────────

import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { SectionHead, Status, Check, Notice, Arrow } from "@/components/Checklist";
import { usePageTurn, useTurnKey, opensElsewhere } from "@/lib/motion";
import { Entry } from "@/lib/sequence";
import { tagBorderClass } from "@/lib/tagColors";
import { projectTintClass } from "@/lib/projectTint";
import { trackEvent } from "@/lib/analytics";

const PROJECTS = [
    {
        id: "local-bank-statement-analyzer",
        name: "Local Bank Statement Analyzer",
        description:
            "Import months or years of bank and credit-card statements and get one consolidated, local view of your finances across every account. Deterministic Python parses the numbers and reconciles every statement against its own opening and closing balances; AI is used only for categorization and explanation. Raw statements stay on the machine, and only an allowlisted set of sanitized fields ever reaches a model.",
        status: "active",
        stack: ["Electron", "React", "TypeScript", "FastAPI", "Python", "SQLModel", "Alembic", "pdfplumber", "Recharts", "Tailwind CSS", "pytest"],
        milestones: [
            { label: "Extract raw transactions from PDF statements", done: true },
            { label: "Define and validate a normalized transaction schema", done: true },
            { label: "Merge multi-account, multi-month statements and reconcile against balances", done: false },
            { label: "Detect recurring expenses, duplicates, and spending categories", done: true },
            { label: "Strip PII and surface a consolidated financial dashboard", done: true },
        ],
        demoUrl: null,
        githubUrl: null,
    },
];

const SHIPPED = [
    {
        id: "property-bill-automation",
        name: "Property Bill Automation",
        description:
            "A six-week team build in the Dallas Software Developers 2026 cohort: upload property invoices, extract the bill details with AI, route bills for approval, and track payment runs. As a full-stack engineer I built the backend foundation and database schema, secure invoice upload designed for failure cases, and vendor and property management.",
        phase: "Shipped · Nov 2026 · Team project",
        status: "verified",
        cta: "Read the case study",
        stack: [
            "Next.js",
            "TypeScript",
            "FastAPI",
            "Python",
            "Supabase",
            "PostgreSQL",
            "Claude API",
            "Playwright",
        ],
        milestones: [
            { label: "Set up the FastAPI backend, CI, and Supabase schema migrations", done: true },
            { label: "Secure invoice PDF upload with validation", done: true },
            { label: "Save and edit draft bills on the dashboard", done: true },
            { label: "Vendor and property management with address matching", done: true },
            { label: "Review teammates' pull requests and turn requirements into tickets", done: true },
        ],
    },
    {
        id: "digital-twin",
        name: "AI Digital Twin",
        description:
            "An AI assistant that answers questions about my background, experience, and projects in my own framing. Grounded in a curated summary and my LinkedIn export, it captures contact details from interested visitors, flags anything it couldn't answer, and embeds directly into this site at /twin. As a public endpoint it degrades gracefully on provider errors, logs every turn, and rate-limits abusive clients.",
        phase: "Shipped · Aug 2026",
        status: "verified",
        cta: "Read the case study",
        stack: [
            "Python",
            "OpenAI API",
            "Gradio",
            "Hugging Face Spaces",
            "GitHub Actions",
            "uv",
        ],
        milestones: [
            { label: "Ground answers in a curated professional summary and LinkedIn data", done: true },
            { label: "Run an OpenAI tool-calling loop with function tools", done: true },
            { label: "Capture leads and flag unanswered questions via push notification", done: true },
            { label: "Ship a standalone UI and a portfolio-embedded mode", done: true },
            { label: "Automate push-to-deploy to Hugging Face Spaces", done: true },
            { label: "Harden for public traffic — graceful fallbacks, structured logging, rate limit", done: true },
        ],
    },
    {
        id: "compgentic",
        name: "Compgentic",
        description:
            "The production website for my own software consulting business, aimed at local service companies. I owned the whole delivery: business requirements, customer experience, the contact workflow, transactional email, failure testing, and deployment.",
        phase: "Shipped · Dec 2026 · Independent project",
        status: "verified",
        cta: "Read the case study",
        liveUrl: "https://compgentic.com/",
        cover: {
            src: "/projects/compgentic/compgentic-cover.webp",
            alt: "The Compgentic homepage shown on a laptop and a phone.",
        },
        stack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Zod", "Resend", "Vitest", "Vercel"],
        milestones: [
            { label: "Design and build a responsive customer-facing website", done: true },
            { label: "Server-side contact workflow with input validation", done: true },
            { label: "Transactional email through Resend with domain authentication", done: true },
            { label: "Duplicate-submission protection and rate limiting", done: true },
            { label: "Test failure paths and deploy to production", done: true },
        ],
    },
];

// ─── Project card ─────────────────────────────────────────────────────────────
// The card becomes the case study's header the same way a Notes card becomes
// an article's header: paired by id/slug, only while the turn to it is in
// flight. Shared by the Shipped and In-progress lists.
const ProjectCard = ({ project }) => {
    const turn = usePageTurn();
    const paired = useTurnKey() === project.id;
    const to = `/projects/${project.id}`;

    return (
        <Entry as="article">
            {/* The sheet wraps the link so a card can carry a second link
                (the live site) without nesting one inside the other. */}
            <div className={`sheet group hover:border-ink transition-colors ${projectTintClass(project.id)}`}>
            <Link
                to={to}
                onClick={(e) => {
                    trackEvent("project_case_study_opened", { project: project.name });
                    if (opensElsewhere(e)) return;
                    e.preventDefault();
                    turn(to, project.id);
                }}
                className={`block p-5 md:p-6 ${project.cover ? "lg:grid lg:grid-cols-[minmax(0,1fr)_26rem] lg:gap-8 lg:items-start" : ""}`}
            >
                {project.cover && (
                    <img
                        src={project.cover.src}
                        alt={project.cover.alt}
                        width="1600"
                        height="1000"
                        loading="lazy"
                        className="w-full h-auto border border-rule mb-4 lg:mb-0 lg:order-last"
                    />
                )}
                <div>
                <div
                    className="flex flex-wrap items-baseline justify-between gap-3"
                    style={paired ? { viewTransitionName: "project-stamp" } : undefined}
                >
                    {project.phase && (
                        <p className="placard nums text-ink-faint">{project.phase}</p>
                    )}
                    <Status kind={project.status} />
                </div>
                <h3
                    className="mt-2 text-xl md:text-3xl font-bold text-ink tracking-tight"
                    style={paired ? { viewTransitionName: "project-title" } : undefined}
                >
                    {project.name}
                </h3>
                <p className="text-body mt-2 text-ink-muted">
                    {project.description}
                </p>

                <ul className="mt-4 rule-sub pt-4 space-y-2">
                    {project.milestones.map((m) => (
                        <li key={m.label} className="flex items-start gap-3 text-sm">
                            {m.done ? (
                                <Check className="text-verified mt-0.5" />
                            ) : (
                                <span
                                    className="w-4 h-4 shrink-0 mt-0.5 border border-rule"
                                    aria-hidden="true"
                                />
                            )}
                            <span className={m.done ? "text-ink-faint line-through" : "text-ink-muted"}>
                                {m.label}
                            </span>
                            <span className="sr-only">
                                {m.done ? " — done" : " — not started"}
                            </span>
                        </li>
                    ))}
                </ul>

                {/* Plain chips here, not the <Tag> glossary tooltip: the whole
                    card is a link, so a focusable tooltip trigger inside it
                    would nest interactive elements. The same stack renders
                    with working tooltips on the case study page. */}
                <ul className="mt-4 flex flex-wrap gap-2">
                    {project.stack.map((s) => (
                        <li
                            key={s}
                            className={`placard text-ink-faint border px-2.5 py-1 ${tagBorderClass(s)}`}
                        >
                            {s}
                        </li>
                    ))}
                </ul>

                <p className="mt-5 rule-sub pt-3 placard text-ink group-hover:text-caution-ink transition-colors inline-flex items-center gap-2">
                    {project.cta ?? "View build brief"}
                    <Arrow />
                </p>
                </div>
            </Link>
            {project.liveUrl && (
                <p className="px-5 pb-5 md:px-6 md:pb-6 -mt-2">
                    <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="placard inline-flex items-center gap-2 min-h-6 text-ink-muted hover:text-caution-ink transition-colors"
                    >
                        Visit live website
                        <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>
                </p>
            )}
            </div>
        </Entry>
    );
};

// ─── Section ──────────────────────────────────────────────────────────────────
export const Learning = () => {
    return (
    <section id="projects" className="py-16 md:py-24 scroll-mt-28">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
            <SectionHead
                title="Projects"
                lede="What I've shipped, and what I'm building now."
            />

            <Notice kind="caution" label="Building in public" className="mt-10">
                The shipped projects below are live. The rest are unfinished — a
                running record of work as it's built.
            </Notice>

            {/* ── Shipped ── */}
            <div className="mt-10">
                <p className="placard text-ink-faint">
                    {/* Shipped — <span className="nums">{SHIPPED.length}</span> */}
                </p>
                <div className="mt-3 space-y-6">
                    {SHIPPED.map((project) => (
                        <ProjectCard key={project.id} project={project} />
                    ))}
                </div>
            </div>

            {/* ── In progress ── */}
            <div className="mt-10">
                {/* <p className="placard text-ink-faint">
                    In progress — <span className="nums">{PROJECTS.length}</span> of{" "}
                    <span className="nums">4</span> started
                </p> */}
                <div className="mt-3 space-y-6">
                    {PROJECTS.map((project) => (
                        <ProjectCard key={project.id} project={project} />
                    ))}
                </div>
            </div>
        </div>
    </section>
    );
};
