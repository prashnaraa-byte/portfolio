import { useEffect, useRef, useState } from "react";
import ReactMarkdown from "react-markdown";
import { X, Github, ExternalLink, Star, GitFork } from "lucide-react";
import { github } from "@/data";
import Badge from "./ui/badge";

// Style README elements to match the site. Images are hidden because relative image links break outside GitHub.
const strip = ({ node, ...p }) => p;
const md = {
    h1: () => null,
    h2: (p) => <h3 className="mb-2 mt-6 font-display text-xl font-extrabold" {...strip(p)} />,
    h3: (p) => <h4 className="mb-2 mt-4 font-display text-lg font-extrabold" {...strip(p)} />,
    p: (p) => <p className="mb-3 leading-relaxed" {...strip(p)} />,
    ul: (p) => <ul className="mb-3 list-disc pl-5" {...strip(p)} />,
    ol: (p) => <ol className="mb-3 list-decimal pl-5" {...strip(p)} />,
    a: (p) => <a className="text-cobalt underline" target="_blank" rel="noreferrer" {...strip(p)} />,
    code: (p) => <code className="rounded bg-mist px-1 py-0.5 text-sm" {...strip(p)} />,
    pre: (p) => <pre className="mb-3 overflow-x-auto rounded-lg bg-ink p-4 text-sm text-paper [&_code]:bg-transparent [&_code]:p-0" {...strip(p)} />,
    img: () => null,
};

async function loadReadme(owner, name) {
    const key = `gh-readme:${owner}/${name}`;
    const cached = sessionStorage.getItem(key);
    if (cached !== null) return cached;
    const res = await fetch(`https://api.github.com/repos/${owner}/${name}/readme`, {
        headers: { Accept: "application/vnd.github.raw+json" },
    });
    if (res.status === 404) return "";
    if (!res.ok) throw new Error(res.status);
    const text = (await res.text()).replace(/^\s*(\[!\[|!\[).*$/gm, "").slice(0, 6000);
    try { sessionStorage.setItem(key, text); } catch { /* storage full */ }
    return text;
}

export default function ProjectModal({ project: p, onClose }) {
    const [readme, setReadme] = useState(p.details ? { status: "ok", text: p.details } : { status: p.name ? "loading" : "none", text: "" });
    const closeRef = useRef(null);

    useEffect(() => {
        closeRef.current?.focus();
        const onKey = (e) => e.key === "Escape" && onClose();
        document.addEventListener("keydown", onKey);
        const prev = document.body.style.overflow;
        document.body.style.overflow = "hidden";
        return () => { document.removeEventListener("keydown", onKey); document.body.style.overflow = prev; };
    }, [onClose]);

    useEffect(() => {
        if (!p.name || p.details) return;
        loadReadme(p.owner || github.username, p.name)
            .then((text) => setReadme({ status: text ? "ok" : "none", text }))
            .catch(() => setReadme({ status: "error", text: "" }));
    }, [p.owner, p.name, p.details]);

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-ink/60 p-4" onClick={onClose}>
            <div role="dialog" aria-modal="true" aria-label={p.title}
                className="max-h-[85vh] w-full max-w-2xl overflow-y-auto rounded-xl bg-paper p-6 sm:p-8"
                onClick={(e) => e.stopPropagation()}>
                <div className="flex items-start justify-between gap-4">
                    <h3 className="font-display text-3xl font-extrabold">{p.title}</h3>
                    <button ref={closeRef} onClick={onClose} aria-label="Close" className="rounded-lg p-2 hover:bg-mist"><X size={20} /></button>
                </div>

                <div className="mt-2 flex flex-wrap items-center gap-4 text-sm">
                    {p.stars !== undefined && <span className="flex items-center gap-1"><Star size={14} /> {p.stars}</span>}
                    {p.forks !== undefined && <span className="flex items-center gap-1"><GitFork size={14} /> {p.forks}</span>}
                    {p.updated && <span>Updated {new Date(p.updated).toLocaleDateString("en", { year: "numeric", month: "short", day: "numeric" })}</span>}
                    {p.license && <span>{p.license} license</span>}
                </div>

                <p className="mt-5 text-lg">{p.desc}</p>
                <div className="mt-4 flex flex-wrap gap-2">{p.tags.map((t) => <Badge key={t}>{t}</Badge>)}</div>

                <div className="mt-6 border-t border-ink/15 pt-2">
                    <h4 className="mt-4 font-display text-xl font-extrabold">About this project</h4>
                    {readme.status === "loading" && <p className="mt-3">Loading README...</p>}
                    {readme.status === "error" && <p className="mt-3">Couldn't load the README from GitHub. Open the repo to read it.</p>}
                    {readme.status === "none" && <p className="mt-3">{p.name ? "This repo has no README yet. Add one to explain what the project does." : p.desc}</p>}
                    {readme.status === "ok" && <div className="mt-3"><ReactMarkdown components={md}>{readme.text}</ReactMarkdown></div>}
                </div>

                <div className="mt-6 flex flex-wrap gap-3">
                    {p.repo && <a href={p.repo} className="flex items-center gap-2 rounded-lg bg-ink px-5 py-3 text-paper hover:bg-cobalt"><Github size={18} /> View code</a>}
                    {p.live && <a href={p.live} className="flex items-center gap-2 rounded-lg border border-ink/30 px-5 py-3 hover:border-cobalt hover:text-cobalt"><ExternalLink size={18} /> Live demo</a>}
                </div>
            </div>
        </div>
    );
}