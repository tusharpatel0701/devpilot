import Link from "next/link";
import { Check, FileCode2, Folder, Lock, Star } from "lucide-react";

import { ModeToggle } from "@/components/ui/mode-toggle";
import { DevPilotIcon } from "@/components/icons/devpilot-icon";

/* Data                                                                */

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
    { name: "payments-api", lang: "Java", stars: 42, status: "Indexed", ready: true, isPrivate: true },
    { name: "web-dashboard", lang: "TypeScript", stars: 18, status: "Indexed", ready: true, isPrivate: false },
    { name: "ml-experiments", lang: "Python", stars: 7, status: "Not indexed", ready: false, isPrivate: true },
    { name: "portfolio", lang: "Vue", stars: 3, status: "Not indexed", ready: false, isPrivate: false },
];



const css = `
@keyframes fade{from{opacity:0;transform:translateY(12px)}to{opacity:1;transform:none}}
.fade{animation:fade .9s cubic-bezier(.2,.7,.2,1) both}
@media (prefers-reduced-motion:reduce){.fade{animation:none}}
`;

const blue = "bg-[#0071e3] text-white hover:bg-[#0077ed]";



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

function Panel({
    title,
    text,
    children,
    className = "",
}: {
    title: string;
    text: string;
    children: React.ReactNode;
    className?: string;
}) {
    return (
        <div className={`flex flex-col rounded-[28px] bg-muted/60 p-8 sm:p-10 ${className}`}>
            <h3 className="font-heading text-2xl font-semibold tracking-tight sm:text-3xl">{title}</h3>
            <p className="mt-3 max-w-sm text-base leading-7 text-muted-foreground">{text}</p>
            <div className="mt-8 flex-1">{children}</div>
        </div>
    );
}


export default function Home() {
    return (
        <main className="min-h-screen bg-background text-foreground antialiased">
            <style>{css}</style>

            {/* Navbar */}
            <header className="sticky top-0 z-50 border-b border-border/50 bg-background/80 backdrop-blur-xl">
                <div className="mx-auto flex h-12 max-w-5xl items-center justify-between px-5">
                    <Link href="/" className="flex items-center gap-2">
                        <DevPilotIcon className="size-6" />
                        <span className="font-heading text-sm font-semibold">DevPilot</span>
                    </Link>

                    <nav className="hidden items-center gap-8 text-xs text-muted-foreground md:flex">
                        <Link href="#features" className="transition hover:text-foreground">Features</Link>
                        <Link href="#how-it-works" className="transition hover:text-foreground">How it works</Link>
                        <Link href="#github" className="transition hover:text-foreground">GitHub</Link>
                    </nav>

                    <div className="flex items-center gap-3">
                        <ModeToggle />
                        <Link
                            href="/login"
                            className={`rounded-full px-4 py-1.5 text-xs font-medium transition ${blue}`}
                        >
                            Sign in
                        </Link>
                    </div>
                </div>
            </header>

            {/* Hero */}
            <section className="px-5 pb-24 pt-20 text-center sm:pt-32">
                <div className="fade mx-auto max-w-4xl">
                    <h1 className="font-heading text-5xl font-semibold leading-[1.05] tracking-[-0.03em] sm:text-7xl lg:text-8xl">
                        Ask your repository anything.
                    </h1>
                    <p className="mx-auto mt-6 max-w-xl text-lg leading-8 text-muted-foreground sm:text-xl">
                        Connect GitHub, index a project and chat with your code. Every answer
                        shows the files it came from.
                    </p>

                    <div className="mt-9 flex flex-col items-center justify-center gap-4 sm:flex-row sm:gap-6">
                        <Link
                            href="/login"
                            className={`inline-flex items-center gap-2 rounded-full px-6 py-3 text-base font-medium transition ${blue}`}
                        >
                            <GithubMark className="size-[18px]" />
                            Continue with GitHub
                        </Link>
                        <Link href="#features" className="text-base text-[#0071e3] hover:underline">
                            See how it works &rsaquo;
                        </Link>
                    </div>
                </div>

                {/* Product preview */}
                <div className="fade mx-auto mt-20 max-w-4xl text-left [animation-delay:.25s]">
                    <div className="overflow-hidden rounded-3xl border border-border bg-card shadow-[0_30px_80px_-30px_rgba(0,0,0,0.25)]">
                        <div className="flex h-11 items-center gap-3 border-b border-border px-4">
                            <div className="flex items-center gap-1.5">
                                <span className="size-3 rounded-full bg-[#ff5f57]" />
                                <span className="size-3 rounded-full bg-[#febc2e]" />
                                <span className="size-3 rounded-full bg-[#28c840]" />
                            </div>
                            <span className="mx-auto text-xs text-muted-foreground">acme/payments-api</span>
                            <span className="w-[54px]" aria-hidden />
                        </div>

                        <div className="grid md:grid-cols-[200px_1fr]">
                            <div className="hidden space-y-2 border-r border-border bg-muted/40 p-4 text-[13px] text-muted-foreground md:block">
                                <div className="flex items-center gap-2"><Folder size={14} /> src</div>
                                <div className="flex items-center gap-2 pl-4"><Folder size={14} /> auth</div>
                                <div className="flex items-center gap-2 rounded-md bg-foreground/5 py-1 pl-8 pr-2 text-foreground">
                                    <FileCode2 size={14} /> SecurityConfig.java
                                </div>
                                <div className="flex items-center gap-2 pl-8"><FileCode2 size={14} /> OAuthHandler.java</div>
                                <div className="flex items-center gap-2 pl-4"><Folder size={14} /> repos</div>
                                <div className="flex items-center gap-2"><Folder size={14} /> app</div>
                            </div>

                            <div className="space-y-5 p-6 sm:p-8">
                                <div className="ml-auto w-fit max-w-[85%] rounded-3xl bg-[#0071e3] px-5 py-3 text-sm leading-6 text-white">
                                    How does the authentication flow work?
                                </div>

                                <div className="max-w-[92%] space-y-3">
                                    <p className="text-sm leading-7">
                                        Sign-in uses GitHub OAuth. Spring Security sends the user to
                                        GitHub, then your backend creates a session for the workspace.
                                    </p>
                                    <div className="flex flex-wrap gap-2">
                                        {sources.map((source) => (
                                            <span
                                                key={source}
                                                className="rounded-full bg-muted px-3 py-1 text-xs text-muted-foreground"
                                            >
                                                {source}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    <p className="mt-5 text-center text-xs text-muted-foreground">
                        An illustrative preview of the DevPilot experience.
                    </p>
                </div>
            </section>

            {/* Features */}
            <section id="features" className="px-5 py-24 sm:py-32">
                <div className="mx-auto max-w-5xl">
                    <h2 className="mx-auto max-w-2xl text-center font-heading text-4xl font-semibold tracking-[-0.02em] sm:text-6xl">
                        Understand any codebase faster.
                    </h2>

                    <div className="mt-16 grid gap-5 md:grid-cols-2">
                        <Panel
                            title="Chat with your code"
                            text="Ask about implementation, structure or technical decisions and get answers grounded in your own repository."
                        >
                            <div className="overflow-hidden rounded-2xl bg-background text-[12px] leading-6">
                                <div className="px-4 pt-3 text-[11px] text-muted-foreground">
                                    auth/SecurityConfig.java
                                </div>
                                <pre className="overflow-x-auto px-4 pb-4 pt-1 font-mono text-muted-foreground">
                                    <code>
                                        {"@Bean\nSecurityFilterChain chain(HttpSecurity http) {\n  return http\n    .oauth2Login(withDefaults())\n    .build();\n}"}
                                    </code>
                                </pre>
                            </div>
                        </Panel>

                        <Panel
                            title="Works with GitHub"
                            text="Sign in with GitHub OAuth and see your public and private repositories right away."
                        >
                            <ul className="space-y-4 text-base">
                                {["One-click GitHub sign in", "Public and private repos", "Default branch detected"].map((item) => (
                                    <li key={item} className="flex items-center gap-3">
                                        <Check size={18} className="text-[#0071e3]" strokeWidth={2.5} />
                                        {item}
                                    </li>
                                ))}
                            </ul>
                        </Panel>

                        <Panel
                            title="See how it fits together"
                            text="Explore files and folders and learn how the parts of a project connect."
                        >
                            <div className="space-y-2 rounded-2xl bg-background p-5 text-[13px] text-muted-foreground">
                                <div className="flex items-center gap-2"><Folder size={14} /> src</div>
                                <div className="flex items-center gap-2 pl-5"><Folder size={14} /> auth</div>
                                <div className="flex items-center gap-2 pl-10 text-foreground"><FileCode2 size={14} /> SecurityConfig.java</div>
                                <div className="flex items-center gap-2 pl-5"><Folder size={14} /> repos</div>
                            </div>
                        </Panel>

                        <Panel
                            title="Answers show their sources"
                            text="Every reply links back to the exact files and lines, so you can check it yourself."
                        >
                            <div className="flex flex-wrap gap-2">
                                {sources.map((source) => (
                                    <span
                                        key={source}
                                        className="rounded-full bg-background px-3 py-1.5 text-xs text-muted-foreground"
                                    >
                                        {source}
                                    </span>
                                ))}
                            </div>
                        </Panel>
                    </div>
                </div>
            </section>

            {/* How it works */}
            <section id="how-it-works" className="px-5 py-24 sm:py-32">
                <div className="mx-auto max-w-5xl">
                    <h2 className="mx-auto max-w-2xl text-center font-heading text-4xl font-semibold tracking-[-0.02em] sm:text-6xl">
                        From repository to answers in three steps.
                    </h2>

                    <div className="mt-16 grid gap-12 md:grid-cols-3 md:gap-8">
                        {steps.map((step, index) => (
                            <div key={step.title} className="text-center md:text-left">
                                <div className="font-heading text-6xl font-semibold tracking-tight text-muted-foreground/40">
                                    {index + 1}
                                </div>
                                <h3 className="mt-4 font-heading text-xl font-semibold">{step.title}</h3>
                                <p className="mx-auto mt-2 max-w-xs text-base leading-7 text-muted-foreground md:mx-0">
                                    {step.description}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* GitHub */}
            <section id="github" className="px-5 py-24 sm:py-32">
                <div className="mx-auto max-w-3xl text-center">
                    <h2 className="font-heading text-4xl font-semibold tracking-[-0.02em] sm:text-6xl">
                        Your GitHub, ready to explore.
                    </h2>
                    <p className="mx-auto mt-5 max-w-lg text-lg leading-8 text-muted-foreground">
                        Sync your repositories, see what is indexed and open a chat on any
                        project that is ready.
                    </p>
                </div>

                <div className="mx-auto mt-14 max-w-3xl overflow-hidden rounded-[28px] bg-muted/60 p-2">
                    <ul className="divide-y divide-border/70 rounded-3xl bg-card">
                        {repos.map((repo) => (
                            <li key={repo.name} className="flex items-center gap-4 px-6 py-4">
                                <div className="min-w-0 flex-1">
                                    <div className="flex items-center gap-2">
                                        <span className="truncate text-base font-medium">{repo.name}</span>
                                        {repo.isPrivate && (
                                            <Lock size={12} className="shrink-0 text-muted-foreground" aria-label="Private" />
                                        )}
                                    </div>
                                    <div className="mt-1 flex items-center gap-4 text-sm text-muted-foreground">
                                        <span>{repo.lang}</span>
                                        <span className="inline-flex items-center gap-1">
                                            <Star size={13} /> {repo.stars}
                                        </span>
                                    </div>
                                </div>

                                <span
                                    className={`shrink-0 rounded-full px-3 py-1 text-xs font-medium ${
                                        repo.ready
                                            ? "bg-[#0071e3]/10 text-[#0071e3]"
                                            : "bg-muted text-muted-foreground"
                                    }`}
                                >
                                    {repo.status}
                                </span>
                            </li>
                        ))}
                    </ul>
                </div>

                <div className="mt-10 text-center">
                    <Link
                        href="/login"
                        className={`inline-flex items-center gap-2 rounded-full px-6 py-3 text-base font-medium transition ${blue}`}
                    >
                        <GithubMark className="size-[18px]" />
                        Connect your GitHub
                    </Link>
                </div>
            </section>

            {/* CTA */}
            <section className="px-5 pb-24 pt-16 sm:pb-32">
                <div className="mx-auto max-w-5xl rounded-[32px] bg-foreground px-6 py-20 text-center text-background sm:py-28">
                    <h2 className="mx-auto max-w-2xl font-heading text-4xl font-semibold tracking-[-0.02em] sm:text-6xl">
                        Ready to understand your code?
                    </h2>
                    <p className="mx-auto mt-5 max-w-md text-lg leading-8 opacity-70">
                        Sign in with GitHub and start asking questions in minutes.
                    </p>
                    <Link
                        href="/login"
                        className={`mt-9 inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-base font-medium transition ${blue}`}
                    >
                        <GithubMark className="size-[18px]" />
                        Get started with GitHub
                    </Link>
                </div>
            </section>

            {/* Footer */}
            <footer className="border-t border-border/60 px-5 py-8">
                <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-4 text-xs text-muted-foreground sm:flex-row">
                    <p>
                        © <CopyrightYear /> DevPilot. Built for developers.
                    </p>
                    <nav className="flex items-center gap-6">
                        <Link href="#features" className="transition hover:text-foreground">Features</Link>
                        <Link href="#how-it-works" className="transition hover:text-foreground">How it works</Link>
                        <Link href="/login" className="transition hover:text-foreground">Sign in</Link>
                    </nav>
                </div>
            </footer>
        </main>
    );
}