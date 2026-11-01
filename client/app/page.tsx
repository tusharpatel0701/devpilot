import Link from "next/link";
import {
    ArrowRight,
    Check,
    FileCode2,
    Folder,
    GitBranch,
    GitCommitHorizontal,
    Lock,
    MessageSquare,
    Sparkles,
    Star,
} from "lucide-react";

import { ModeToggle } from "@/components/ui/mode-toggle";
import { DevPilotIcon } from "@/components/icons/devpilot-icon";

/* ------------------------------------------------------------------ */
/* Data                                                                */
/* ------------------------------------------------------------------ */

const sources = [
    "auth/SecurityConfig.java:42",
    "auth/OAuthSuccessHandler.java:18",
    "app/login/page.tsx:9",
];

const steps = [
    {
        title: "Connect GitHub",
        description: "Sign in with GitHub. Your repositories show up in your workspace.",
    },
    {
        title: "Index a repository",
        description: "Pick a project. DevPilot reads the files and gets ready to answer.",
    },
    {
        title: "Ask anything",
        description: "Chat with your code and see exactly which files each answer came from.",
    },
];

const repos = [
    { name: "payments-api", lang: "Java", dot: "bg-orange-500", stars: 42, status: "Indexed", ready: true, isPrivate: true },
    { name: "web-dashboard", lang: "TypeScript", dot: "bg-blue-500", stars: 18, status: "Indexed", ready: true, isPrivate: false },
    { name: "ml-experiments", lang: "Python", dot: "bg-yellow-400", stars: 7, status: "Not indexed", ready: false, isPrivate: true },
    { name: "portfolio", lang: "Vue", dot: "bg-emerald-500", stars: 3, status: "Not indexed", ready: false, isPrivate: false },
];

/* ------------------------------------------------------------------ */
/* Styles                                                              */
/* ------------------------------------------------------------------ */

const css = `
@keyframes rise{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:none}}
@keyframes caret{50%{opacity:0}}
@keyframes bob{0%,100%{transform:translateY(0)}50%{transform:translateY(-6px)}}
.rise{opacity:0;animation:rise .6s cubic-bezier(.2,.7,.2,1) forwards;animation-delay:var(--d,0s)}
.caret{animation:caret 1s steps(1) infinite}
.bob{animation:bob 6s ease-in-out infinite}
@media (prefers-reduced-motion:reduce){.rise{opacity:1;animation:none}.caret,.bob{animation:none}}
`;

const gridTexture =
    "[background-image:linear-gradient(to_right,var(--border)_1px,transparent_1px),linear-gradient(to_bottom,var(--border)_1px,transparent_1px)] [background-size:56px_56px]";

/* ------------------------------------------------------------------ */
/* Small pieces                                                        */
/* ------------------------------------------------------------------ */

async function CopyrightYear() {
    "use cache";
    return <>{new Date().getFullYear()}</>;
}

function GithubMark({ className }: { className?: string }) {
    return (
        <svg viewBox="0 0 16 16" aria-hidden="true" fill="currentColor" className={className}>
            <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z" />
        </svg>
    );
}

/** GitHub-style contribution graph. Deterministic so server and client render the same. */
function ContributionGraph({
    tone = "green",
    cols = 22,
}: {
    tone?: "green" | "light";
    cols?: number;
}) {
    const levels =
        tone === "light"
            ? ["bg-white/5", "bg-white/10", "bg-white/20", "bg-white/35", "bg-white/55"]
            : [
                  "bg-muted",
                  "bg-emerald-500/25",
                  "bg-emerald-500/45",
                  "bg-emerald-500/70",
                  "bg-emerald-500",
              ];
    const rows = 7;

    return (
        <div
            aria-hidden
            className="grid grid-flow-col gap-[3px]"
            style={{ gridTemplateRows: `repeat(${rows}, minmax(0, 1fr))` }}
        >
            {Array.from({ length: cols * rows }).map((_, i) => {
                const col = Math.floor(i / rows);
                const row = i % rows;
                const wave = (col * 7 + row * 13 + ((col * row) % 5)) % 5;
                const level = col < 2 ? wave % 2 : wave;
                return (
                    <span
                        key={i}
                        className={`aspect-square w-full rounded-[3px] ${levels[level]}`}
                    />
                );
            })}
        </div>
    );
}

function GithubButton({ className = "", label = "Continue with GitHub" }: { className?: string; label?: string }) {
    return (
        <Link
            href="/login"
            className={`group inline-flex items-center justify-center gap-2.5 rounded-xl px-6 py-3.5 text-sm font-semibold transition hover:-translate-y-0.5 ${className}`}
        >
            <GithubMark className="size-[18px]" />
            {label}
            <ArrowRight size={16} className="transition group-hover:translate-x-1" />
        </Link>
    );
}

/* ------------------------------------------------------------------ */
/* Page                                                                */
/* ------------------------------------------------------------------ */

export default function Home() {
    return (
        <main className="min-h-screen overflow-hidden bg-background text-foreground">
            <style>{css}</style>

            {/* Navbar */}
            <header className="sticky top-0 z-50 border-b border-border/60 bg-background/80 backdrop-blur-xl">
                <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8">
                    <Link href="/" className="flex items-center gap-2.5">
                        <DevPilotIcon className="size-9" />
                        <span className="font-heading text-xl font-bold tracking-tight">DevPilot</span>
                    </Link>

                    <nav className="hidden items-center gap-8 md:flex">
                        {[
                            ["Features", "#features"],
                            ["How it works", "#how-it-works"],
                            ["GitHub", "#github"],
                        ].map(([label, href]) => (
                            <Link
                                key={href}
                                href={href}
                                className="text-sm text-muted-foreground transition hover:text-foreground"
                            >
                                {label}
                            </Link>
                        ))}
                    </nav>

                    <div className="flex items-center gap-3">
                        <ModeToggle />
                        <Link
                            href="/login"
                            className="inline-flex items-center gap-2 rounded-lg bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground shadow-lg shadow-primary/20 transition hover:opacity-90"
                        >
                            <GithubMark className="size-4" />
                            Sign in
                        </Link>
                    </div>
                </div>
            </header>

            {/* Hero */}
            <section className="relative px-5 pb-20 pt-16 sm:px-8 sm:pt-24">
                <div
                    aria-hidden
                    className={`pointer-events-none absolute inset-0 -z-10 opacity-40 [mask-image:radial-gradient(ellipse_at_top,black,transparent_65%)] ${gridTexture}`}
                />
                <div
                    aria-hidden
                    className="pointer-events-none absolute left-1/2 top-0 -z-10 h-[420px] w-[820px] -translate-x-1/2 rounded-full bg-gradient-to-b from-blue-500/25 via-indigo-500/10 to-transparent blur-[110px]"
                />

                <div className="mx-auto max-w-3xl text-center">
                    <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-border bg-card/70 py-1.5 pl-3 pr-4 text-xs font-medium text-muted-foreground shadow-sm">
                        <GithubMark className="size-3.5 text-foreground" />
                        Made for GitHub repositories
                    </div>

                    <h1 className="font-heading text-5xl font-bold leading-[1.05] tracking-tight sm:text-6xl lg:text-7xl">
                        Ask your repository anything.
                    </h1>

                    <p className="mx-auto mt-6 max-w-xl text-base leading-8 text-muted-foreground sm:text-lg">
                        Connect GitHub, index a project and chat with your code. Every answer
                        points to the files it came from.
                    </p>

                    <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
                        <GithubButton className="bg-primary text-primary-foreground shadow-xl shadow-primary/25" />
                        <Link
                            href="#features"
                            className="inline-flex items-center justify-center rounded-xl border border-border bg-card px-6 py-3.5 text-sm font-semibold transition hover:bg-muted"
                        >
                            See how it works
                        </Link>
                    </div>
                </div>

                {/* Product preview */}
                <div className="relative mx-auto mt-16 max-w-4xl">
                    <div
                        aria-hidden
                        className="absolute -inset-3 rounded-[28px] bg-gradient-to-br from-blue-500/25 via-indigo-500/15 to-cyan-400/20 blur-2xl"
                    />

                    <div className="relative overflow-hidden rounded-2xl border border-border bg-card shadow-2xl shadow-primary/10">
                        {/* Title bar */}
                        <div className="flex h-12 items-center gap-3 border-b border-border bg-muted/30 px-4">
                            <div className="flex items-center gap-1.5">
                                <span className="size-2.5 rounded-full bg-red-400" />
                                <span className="size-2.5 rounded-full bg-yellow-400" />
                                <span className="size-2.5 rounded-full bg-green-400" />
                            </div>
                            <div className="mx-auto flex items-center gap-2 rounded-md border border-border bg-background px-3 py-1 font-mono text-xs text-muted-foreground">
                                <GithubMark className="size-3.5 text-foreground" />
                                acme/payments-api
                            </div>
                            <span className="hidden items-center gap-1.5 rounded-md border border-border bg-background px-2 py-1 font-mono text-[11px] text-muted-foreground sm:inline-flex">
                                <GitBranch size={12} />
                                main
                            </span>
                        </div>

                        <div className="grid md:grid-cols-[220px_1fr]">
                            {/* File tree */}
                            <div className="hidden space-y-1.5 border-r border-border bg-muted/20 p-4 font-mono text-[12px] text-muted-foreground md:block">
                                <div className="flex items-center gap-2"><Folder size={13} className="text-blue-500" /> src</div>
                                <div className="flex items-center gap-2 pl-4"><Folder size={13} /> auth</div>
                                <div className="flex items-center gap-2 rounded-md bg-primary/10 py-1 pl-8 pr-2 text-foreground">
                                    <FileCode2 size={13} className="text-primary" /> SecurityConfig.java
                                </div>
                                <div className="flex items-center gap-2 pl-8"><FileCode2 size={13} /> OAuthHandler.java</div>
                                <div className="flex items-center gap-2 pl-4"><Folder size={13} /> repos</div>
                                <div className="flex items-center gap-2"><Folder size={13} className="text-blue-500" /> app</div>
                            </div>

                            {/* Chat */}
                            <div className="space-y-5 p-5 sm:p-7">
                                <div className="ml-auto w-fit max-w-[88%] rounded-2xl rounded-br-sm bg-primary px-4 py-3 text-sm leading-6 text-primary-foreground">
                                    How does the authentication flow work?
                                </div>

                                <div className="rounded-2xl rounded-bl-sm border border-border bg-muted/40 p-4 text-sm leading-7 text-muted-foreground">
                                    <div className="mb-2 flex items-center gap-2 font-semibold text-foreground">
                                        <Sparkles size={15} className="text-primary" />
                                        DevPilot AI
                                    </div>

                                    <p className="rise [--d:0.4s]">
                                        Sign-in uses GitHub OAuth. Spring Security sends the user to
                                        GitHub, then your backend creates a session for the workspace.
                                    </p>

                                    <div className="rise mt-3 flex flex-wrap gap-2 [--d:1s]">
                                        {sources.map((source) => (
                                            <span
                                                key={source}
                                                className="inline-flex items-center gap-1.5 rounded-md border border-border bg-background px-2 py-1 font-mono text-[11px]"
                                            >
                                                <FileCode2 size={11} className="text-primary" />
                                                {source}
                                            </span>
                                        ))}
                                    </div>

                                    <span className="rise mt-3 inline-block h-4 w-[3px] rounded-full align-middle [--d:1.5s]">
                                        <span className="caret block h-full w-full rounded-full bg-primary" />
                                    </span>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Floating chips */}
                    <div className="bob absolute -left-4 top-28 hidden items-center gap-2 rounded-xl border border-border bg-card px-3.5 py-2.5 text-xs font-medium shadow-xl lg:flex">
                        <span className="size-2 rounded-full bg-emerald-500" />
                        1,284 files indexed
                    </div>
                    <div className="bob absolute -right-4 bottom-16 hidden items-center gap-2 rounded-xl border border-border bg-card px-3.5 py-2.5 font-mono text-xs shadow-xl [animation-delay:1.5s] lg:flex">
                        <GitCommitHorizontal size={14} className="text-muted-foreground" />
                        a3f9c21
                        <span className="font-sans text-muted-foreground">on main</span>
                    </div>
                </div>

                <p className="mt-6 text-center text-xs text-muted-foreground">
                    An illustrative preview of the DevPilot experience.
                </p>
            </section>

            {/* Features */}
            <section id="features" className="border-t border-border/60 bg-muted/20 px-5 py-24 sm:px-8">
                <div className="mx-auto max-w-6xl">
                    <div className="mb-12 max-w-2xl">
                        <h2 className="font-heading text-3xl font-bold tracking-tight sm:text-4xl">
                            Understand any codebase faster
                        </h2>
                        <p className="mt-4 text-base leading-7 text-muted-foreground">
                            Repository exploration and AI help, together in one place.
                        </p>
                    </div>

                    <div className="grid gap-5 lg:grid-cols-3">
                        {/* Chat with code */}
                        <div className="rounded-3xl border border-border bg-card p-7 lg:col-span-2">
                            <div className="mb-5 flex size-11 items-center justify-center rounded-xl bg-blue-500/10 text-blue-500">
                                <MessageSquare size={22} />
                            </div>
                            <h3 className="font-heading text-xl font-semibold">Chat with your code</h3>
                            <p className="mt-2 max-w-md text-sm leading-7 text-muted-foreground">
                                Ask about implementation, structure or technical decisions and get
                                answers grounded in your own repository.
                            </p>

                            <div className="mt-6 overflow-hidden rounded-xl border border-border bg-background/70 font-mono text-[12px] leading-6">
                                <div className="flex items-center gap-2 border-b border-border px-4 py-2 text-[11px] text-muted-foreground">
                                    <FileCode2 size={13} /> auth/SecurityConfig.java
                                </div>
                                <pre className="overflow-x-auto px-4 py-3 text-muted-foreground">
                                    <code>
                                        <span className="text-violet-500">@Bean</span>
                                        {"\n"}
                                        <span className="text-sky-500">SecurityFilterChain</span>
                                        {" chain(HttpSecurity http) {\n  return http\n    ."}
                                        <span className="text-emerald-500">oauth2Login</span>
                                        {"(withDefaults())\n    .build();\n}"}
                                    </code>
                                </pre>
                            </div>
                        </div>

                        {/* GitHub */}
                        <div className="rounded-3xl border border-border bg-card p-7">
                            <div className="mb-5 flex size-11 items-center justify-center rounded-xl bg-foreground/10 text-foreground">
                                <GithubMark className="size-5" />
                            </div>
                            <h3 className="font-heading text-xl font-semibold">Works with GitHub</h3>
                            <p className="mt-2 text-sm leading-7 text-muted-foreground">
                                Sign in with GitHub OAuth and see your public and private
                                repositories right away.
                            </p>
                            <ul className="mt-6 space-y-3 text-sm">
                                {["One-click GitHub sign in", "Public and private repos", "Default branch detected"].map((item) => (
                                    <li key={item} className="flex items-center gap-2.5">
                                        <span className="flex size-5 items-center justify-center rounded-full bg-emerald-500/15 text-emerald-500">
                                            <Check size={12} strokeWidth={3} />
                                        </span>
                                        {item}
                                    </li>
                                ))}
                            </ul>
                        </div>

                        {/* Structure */}
                        <div className="rounded-3xl border border-border bg-card p-7">
                            <div className="mb-5 flex size-11 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-500">
                                <Folder size={22} />
                            </div>
                            <h3 className="font-heading text-xl font-semibold">See how it fits together</h3>
                            <p className="mt-2 text-sm leading-7 text-muted-foreground">
                                Explore files and folders and learn how the parts of a project connect.
                            </p>
                            <div className="mt-6 space-y-1.5 rounded-xl border border-border bg-background/70 p-4 font-mono text-[12px] text-muted-foreground">
                                <div className="flex items-center gap-2"><Folder size={13} className="text-emerald-500" /> src</div>
                                <div className="flex items-center gap-2 pl-5"><Folder size={13} /> auth</div>
                                <div className="flex items-center gap-2 pl-10 text-foreground"><FileCode2 size={13} className="text-emerald-500" /> SecurityConfig.java</div>
                                <div className="flex items-center gap-2 pl-5"><Folder size={13} /> repos</div>
                            </div>
                        </div>

                        {/* Sources */}
                        <div className="rounded-3xl border border-border bg-card p-7 lg:col-span-2">
                            <div className="mb-5 flex size-11 items-center justify-center rounded-xl bg-orange-500/10 text-orange-500">
                                <FileCode2 size={22} />
                            </div>
                            <h3 className="font-heading text-xl font-semibold">Answers show their sources</h3>
                            <p className="mt-2 max-w-md text-sm leading-7 text-muted-foreground">
                                Every reply links back to the exact files and lines, so you can
                                check it yourself.
                            </p>
                            <div className="mt-6 flex flex-wrap gap-2">
                                {sources.map((source) => (
                                    <span
                                        key={source}
                                        className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-background/70 px-3 py-1.5 font-mono text-[11px] text-muted-foreground"
                                    >
                                        <Check size={12} className="text-orange-500" />
                                        {source}
                                    </span>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* How it works */}
            <section id="how-it-works" className="px-5 py-24 sm:px-8">
                <div className="mx-auto max-w-6xl">
                    <div className="max-w-2xl">
                        <h2 className="font-heading text-3xl font-bold tracking-tight sm:text-4xl">
                            From repository to answers in three steps
                        </h2>
                    </div>

                    <div className="relative mt-14 grid gap-10 md:grid-cols-3">
                        <div
                            aria-hidden
                            className="absolute left-[16.6%] right-[16.6%] top-5 hidden border-t border-dashed border-border md:block"
                        />
                        {steps.map((step, index) => (
                            <div key={step.title} className="relative">
                                <div className="relative flex size-10 items-center justify-center rounded-full border border-primary/40 bg-background font-mono text-sm font-semibold text-primary">
                                    {index + 1}
                                </div>
                                <h3 className="mt-5 font-heading text-xl font-semibold">{step.title}</h3>
                                <p className="mt-2 max-w-xs text-sm leading-7 text-muted-foreground">
                                    {step.description}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* GitHub section */}
            <section id="github" className="border-t border-border/60 bg-muted/20 px-5 py-24 sm:px-8">
                <div className="mx-auto grid max-w-6xl items-center gap-14 lg:grid-cols-[0.9fr_1.1fr]">
                    <div>
                        <h2 className="font-heading text-3xl font-bold tracking-tight sm:text-4xl">
                            Your GitHub, ready to explore
                        </h2>
                        <p className="mt-4 max-w-md text-base leading-7 text-muted-foreground">
                            Sync your repositories, see what is indexed and open a chat on any
                            project that is ready.
                        </p>
                        <GithubButton
                            label="Connect your GitHub"
                            className="mt-8 bg-foreground text-background shadow-lg"
                        />
                    </div>

                    <div className="overflow-hidden rounded-2xl border border-border bg-card shadow-xl shadow-primary/5">
                        <div className="flex items-center gap-2 border-b border-border bg-muted/30 px-5 py-3 text-sm font-medium">
                            <GithubMark className="size-4" />
                            Repositories
                            <span className="ml-auto rounded-full border border-border bg-background px-2 py-0.5 font-mono text-xs text-muted-foreground">
                                {repos.length}
                            </span>
                        </div>

                        <ul className="divide-y divide-border">
                            {repos.map((repo) => (
                                <li key={repo.name} className="flex items-center gap-3 px-5 py-3.5">
                                    <div className="min-w-0 flex-1">
                                        <div className="flex items-center gap-2">
                                            <span className="truncate text-sm font-semibold text-primary">
                                                {repo.name}
                                            </span>
                                            {repo.isPrivate && (
                                                <span className="inline-flex shrink-0 items-center gap-1 rounded-full border border-border px-1.5 py-0.5 text-[10px] font-medium text-muted-foreground">
                                                    <Lock size={10} /> Private
                                                </span>
                                            )}
                                        </div>
                                        <div className="mt-1 flex items-center gap-3 text-xs text-muted-foreground">
                                            <span className="inline-flex items-center gap-1.5">
                                                <span className={`size-2.5 rounded-full ${repo.dot}`} />
                                                {repo.lang}
                                            </span>
                                            <span className="inline-flex items-center gap-1">
                                                <Star size={12} /> {repo.stars}
                                            </span>
                                        </div>
                                    </div>

                                    <span
                                        className={`shrink-0 rounded-full px-2.5 py-1 text-[11px] font-medium ${
                                            repo.ready
                                                ? "bg-emerald-500/10 text-emerald-500"
                                                : "bg-muted text-muted-foreground"
                                        }`}
                                    >
                                        {repo.status}
                                    </span>
                                </li>
                            ))}
                        </ul>

                        <div className="border-t border-border bg-muted/20 px-5 py-4">
                            <ContributionGraph />
                        </div>
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className="px-5 pb-20 pt-24 sm:px-8">
                <div className="relative mx-auto max-w-5xl overflow-hidden rounded-3xl bg-gradient-to-br from-blue-600 via-indigo-600 to-violet-700 text-center text-white shadow-2xl shadow-blue-500/25">
                    <div
                        aria-hidden
                        className="absolute -left-24 -top-24 size-80 rounded-full bg-cyan-300/25 blur-[90px]"
                    />
                    <div
                        aria-hidden
                        className="absolute -bottom-32 -right-16 size-96 rounded-full bg-fuchsia-400/20 blur-[100px]"
                    />

                    <div className="relative px-7 pb-8 pt-14 sm:px-12 sm:pt-16">
                        <div className="mx-auto flex size-16 items-center justify-center rounded-2xl border border-white/25 bg-white/10 shadow-lg shadow-black/10 backdrop-blur">
                            <GithubMark className="size-8" />
                        </div>

                        <h2 className="mt-7 font-heading text-3xl font-bold tracking-tight sm:text-5xl">
                            Ready to understand your code?
                        </h2>
                        <p className="mx-auto mt-4 max-w-md text-sm leading-7 text-white/75 sm:text-base">
                            Sign in with GitHub and start asking questions in minutes.
                        </p>

                        <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
                            <GithubButton
                                label="Get started with GitHub"
                                className="bg-white text-indigo-700 shadow-xl shadow-black/20 hover:bg-white/90"
                            />
                            <span className="inline-flex items-center gap-2 rounded-xl border border-white/20 bg-black/20 px-4 py-3 font-mono text-xs text-white/80 backdrop-blur">
                                <span className="text-emerald-300">$</span>
                                devpilot chat acme/payments-api
                                <span className="caret inline-block h-3.5 w-[2px] bg-white/80" />
                            </span>
                        </div>
                    </div>

                    {/* GitHub-style activity strip, fades out towards the top */}
                    <div
                        aria-hidden
                        className="relative mt-4 px-6 pb-6 [mask-image:linear-gradient(to_top,black,transparent)] sm:px-10"
                    >
                        <ContributionGraph tone="light" cols={44} />
                    </div>
                </div>
            </section>

            {/* Footer */}
            <footer className="border-t border-border/60 px-5 py-8 sm:px-8">
                <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 text-xs text-muted-foreground sm:flex-row">
                    <p>
                        © <CopyrightYear /> DevPilot. Built for developers.
                    </p>

                    <nav className="flex items-center gap-6">
                        <Link href="#features" className="transition hover:text-foreground">
                            Features
                        </Link>
                        <Link href="#how-it-works" className="transition hover:text-foreground">
                            How it works
                        </Link>
                        <Link href="/login" className="inline-flex items-center gap-1.5 transition hover:text-foreground">
                            <GithubMark className="size-3.5" />
                            Sign in
                        </Link>
                    </nav>
                </div>
            </footer>
        </main>
    );
}