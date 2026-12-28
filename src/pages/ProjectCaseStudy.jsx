import { useParams, Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { Navbar } from "@/layout/Navbar";
import { Footer } from "@/layout/Footer";
import { getProjectBySlug } from "@/data/projects";
import { Status, Arrow } from "@/components/Checklist";
import { ProjectTabs } from "@/components/ProjectTabs";
import { ProjectMedia } from "@/components/ProjectMedia";
import { Tag } from "@/components/Tag";
import { usePageTurn, useTurnKey, opensElsewhere } from "@/lib/motion";

// The card lives in the Learning section, so that's where Back returns to.
const BACK_TO = "/#projects";
const BACK_LABEL = "Projects";

// Same pairing mechanism as the Notes page turn: the slug travels with the
// turn so the outgoing card and the incoming header can share a name.
const BackLink = ({ className = "", turnKey }) => {
    const turn = usePageTurn();
    return (
        <Link
            to={BACK_TO}
            onClick={(e) => {
                if (opensElsewhere(e)) return;
                e.preventDefault();
                turn(BACK_TO, turnKey);
            }}
            className={`placard inline-flex items-center gap-2 text-ink-muted hover:text-ink transition-colors ${className}`}
        >
            <Arrow dir="left" />
            {BACK_LABEL}
        </Link>
    );
};

// ─── 404 ──────────────────────────────────────────────────────────────────────
const NotFoundPage = () => (
    <div className="max-w-7xl mx-auto px-6 md:px-12 py-20">
        <Helmet>
            <title>Project Not Found | Kervintz Noel</title>
            <meta name="robots" content="noindex" />
        </Helmet>
        <div className="notice notice--warning">
            <p className="notice__band">No such project</p>
            <div className="px-5 py-6">
                <h1 className="text-2xl md:text-3xl font-bold text-ink tracking-tight">
                    This project doesn't exist.
                </h1>
                <p className="mt-3 text-ink-muted max-w-[62ch]">
                    The link may be mistyped, or the project may have been renamed since
                    it was shared.
                </p>
                <p className="mt-6">
                    <BackLink />
                </p>
            </div>
        </div>
    </div>
);

const Shell = ({ children }) => (
    <div className="min-h-screen overflow-x-hidden flex flex-col">
        <Navbar />
        <main className="flex-1 pt-16">{children}</main>
        <Footer />
    </div>
);

// ─── Main ─────────────────────────────────────────────────────────────────────
export const ProjectCaseStudy = () => {
    const { slug } = useParams();
    const project = getProjectBySlug(slug);
    const paired = useTurnKey() === slug;

    if (!project) return <Shell><NotFoundPage /></Shell>;

    const description =
        project.description ??
        project.tabs.problem?.content?.find((b) => b.type === "paragraph")
            ?.text ?? `${project.name} — a build brief by Kervintz Noel.`;

    return (
        <Shell>
            <Helmet>
                <title>{`${project.name} | Kervintz Noel`}</title>
                <meta name="description" content={description} />
            </Helmet>
            <article className="max-w-7xl mx-auto px-6 md:px-12 py-12 md:py-16">
                <BackLink className="inline-block mb-8" turnKey={slug} />

                <header className="rule-head">
                    <div
                        className="flex flex-wrap items-baseline justify-between gap-3"
                        style={paired ? { viewTransitionName: "project-stamp" } : undefined}
                    >
                        <p className="placard nums text-ink-faint">Build brief</p>
                        <Status kind={project.status} />
                    </div>
                    <h1
                        className="mt-4 text-3xl md:text-5xl font-bold text-ink leading-[1.05] tracking-[-0.02em]"
                        style={paired ? { viewTransitionName: "project-title" } : undefined}
                    >
                        {project.headline ?? project.name}
                    </h1>
                    {project.subtitle && (
                        <p className="text-body mt-4 text-ink-muted max-w-[62ch]">
                            {project.subtitle}
                        </p>
                    )}
                </header>

                {(project.video || project.gallery?.length > 0) && (
                    <ProjectMedia
                        video={project.video}
                        gallery={project.gallery}
                        projectName={project.name}
                    />
                )}

                <ProjectTabs project={project} />

                <ul className="mt-16 flex flex-wrap gap-2">
                    {project.stack.map((s) => (
                        <Tag key={s} label={s} />
                    ))}
                </ul>

                <footer className="mt-6 rule-head flex justify-end">
                    <BackLink turnKey={slug} />
                </footer>
            </article>
        </Shell>
    );
};

export default ProjectCaseStudy;
