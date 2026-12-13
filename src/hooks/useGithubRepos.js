import { useEffect, useState } from "react";
import { github, projects as fallback } from "@/data";
import { overrides, manualProjects } from "@/projectOverrides";

const HEADERS = { Accept: "application/vnd.github+json" };
const prettify = (name) => name.replace(/[-_]+/g, " ").replace(/^\w/, (c) => c.toUpperCase());

function toProject(r) {
  const o = overrides[r.name] || {};
  return {
    owner: r.owner.login,
    name: r.name,
    title: o.title || prettify(r.name),
    desc: o.desc || r.description || "No description yet. Add one in the repo settings.",
    tags: o.tags || [r.language, ...(r.topics || []).filter((t) => t !== github.topic).slice(0, 3)].filter(Boolean),
    details: o.details || "",
    readme: r.readme || "",
    langs: r.languages || null,
    files: r.files || [],
    repo: r.html_url,
    live: o.live || r.homepage || "",
    stars: r.stargazers_count,
    forks: r.forks_count,
    updated: r.pushed_at,
    license: r.license?.spdx_id && r.license.spdx_id !== "NOASSERTION" ? r.license.spdx_id : "",
  };
}

function pick(repos) {
  const clean = repos.filter(
    (r) => !r.fork && !r.archived && r.name !== github.username &&
      !r.name.endsWith(".github.io") && !(github.hide || []).includes(r.name)
  );
  const tagged = clean.filter((r) => (r.topics || []).includes(github.topic));
  const pool = tagged.length ? tagged : clean;
  return pool
    .sort((a, b) => b.stargazers_count - a.stargazers_count || new Date(b.pushed_at) - new Date(a.pushed_at))
    .slice(0, github.max)
    .map(toProject);
}

// 1) repos.json made by scripts/fetch-repos.mjs (no rate limit)  2) live GitHub API as a backup
async function load(signal) {
  try {
    const res = await fetch("/repos.json", { signal });
    if (res.ok && (res.headers.get("content-type") || "").includes("json")) {
      const d = await res.json();
      return [...pick(d.own), ...d.extras.map(toProject)];
    }
  } catch (e) { if (e.name === "AbortError") throw e; }

  const res = await fetch(`https://api.github.com/users/${github.username}/repos?per_page=100&sort=pushed`, { signal, headers: HEADERS });
  if (!res.ok) throw new Error(`GitHub API ${res.status} (rate limit? run: node scripts/fetch-repos.mjs later)`);
  const own = pick(await res.json());
  const extras = await Promise.all((github.extraRepos || []).map((full) =>
    fetch(`https://api.github.com/repos/${full}`, { signal, headers: HEADERS }).then((r) => (r.ok ? r.json() : null)).catch(() => null)));
  return [...own, ...extras.filter(Boolean).map(toProject)];
}

export default function useGithubRepos() {
  const [state, setState] = useState({ status: "loading", projects: [] });

  useEffect(() => {
    if (!github.username || github.username === "YOUR_USERNAME") {
      setState({ status: "fallback", projects: fallback });
      return;
    }
    const ctrl = new AbortController();
    load(ctrl.signal)
      .then((p) => { const all = [...p, ...manualProjects]; if (!all.length) throw new Error("no repos found"); setState({ status: "ok", projects: all }); })
      .catch((e) => {
        if (e.name === "AbortError") return; // normal in dev (React StrictMode), not an error
        console.error("GitHub sync failed:", e);
        setState({ status: "fallback", projects: manualProjects.length ? manualProjects : fallback });
      });
    return () => ctrl.abort();
  }, []);

  return state;
}