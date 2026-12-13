import { useState } from "react";
import { Github, ExternalLink, Star } from "lucide-react";
import useGithubRepos from "@/hooks/useGithubRepos";
import Section from "./Section";
import Card from "./ui/card";
import Badge from "./ui/badge";
import ProjectModal from "./ProjectModal";

export default function Projects() {
  const { status, projects } = useGithubRepos();
  const [open, setOpen] = useState(null);
  const stop = (e) => e.stopPropagation();

  return (
    <Section id="projects" title="Projects">
      {status === "loading" ? (
        <p>Loading projects from GitHub...</p>
      ) : (
        <div className="grid gap-5 md:grid-cols-3">
          {projects.map((p) => (
            <Card key={p.title} className="flex cursor-pointer flex-col gap-4 transition-colors hover:border-cobalt" onClick={() => setOpen(p)}>
              <div className="flex items-start justify-between gap-2">
                <h3 className="font-display text-xl font-extrabold">
                  <button className="text-left" onClick={(e) => { stop(e); setOpen(p); }}>{p.title}</button>
                </h3>
                {p.stars > 0 && <span className="flex items-center gap-1 text-sm"><Star size={14} /> {p.stars}</span>}
              </div>
              <p className="line-clamp-3 flex-1">{p.desc}</p>
              <div className="flex flex-wrap gap-2">{p.tags.map((t) => <Badge key={t}>{t}</Badge>)}</div>
              <div className="flex gap-4 text-sm">
                {p.repo && <a onClick={stop} className="flex items-center gap-1 hover:text-cobalt" href={p.repo}><Github size={16} /> Code</a>}
                {p.live && <a onClick={stop} className="flex items-center gap-1 hover:text-cobalt" href={p.live}><ExternalLink size={16} /> Live demo</a>}
                <span className="ml-auto text-cobalt">View details</span>
              </div>
            </Card>
          ))}
        </div>
      )}
      {open && <ProjectModal project={open} onClose={() => setOpen(null)} />}
    </Section>
  );
}