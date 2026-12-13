// Downloads your repos, their READMEs, languages and file lists from GitHub into public/repos.json,
// so the site never calls GitHub while visitors browse. Optional: set GITHUB_TOKEN (5000 requests/hour instead of 60).
import { writeFile, readFile, mkdir } from "node:fs/promises";
import { github } from "../src/data.js";

const API = "https://api.github.com";
const base = { "User-Agent": "portfolio-sync" };
if (process.env.GITHUB_TOKEN) base.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;

async function request(url, accept) {
  const res = await fetch(url, { headers: { ...base, Accept: accept } });
  if (!res.ok) { const e = new Error(`${res.status} for ${url}`); e.status = res.status; throw e; }
  return res;
}
const getJson = async (url) => (await request(url, "application/vnd.github+json")).json();
// A missing README / files (404) is normal; anything else (like a 403 rate limit) must stop the run.
async function safe(fn, fallback) { try { return await fn(); } catch (e) { if (e.status === 404) return fallback; throw e; } }

const slim = (r) => ({
  name: r.name, owner: { login: r.owner.login }, description: r.description, language: r.language,
  topics: r.topics || [], html_url: r.html_url, homepage: r.homepage, stargazers_count: r.stargazers_count,
  forks_count: r.forks_count, pushed_at: r.pushed_at, license: r.license ? { spdx_id: r.license.spdx_id } : null,
  fork: r.fork, archived: r.archived,
});

async function enrich(r, old) {
  const key = `${r.owner.login}/${r.name}`;
  const prev = old.get(key);
  if (prev && prev.pushed_at === r.pushed_at && prev.files) return { ...slim(r), readme: prev.readme, languages: prev.languages, files: prev.files };
  const url = `${API}/repos/${key}`;
  const readme = await safe(async () => (await request(`${url}/readme`, "application/vnd.github.raw+json")).text(), "");
  const languages = await safe(() => getJson(`${url}/languages`), {});
  const contents = await safe(() => getJson(`${url}/contents`), []);
  const files = Array.isArray(contents) ? contents.map((c) => (c.type === "dir" ? `${c.name}/` : c.name)) : [];
  return { ...slim(r), readme: readme.slice(0, 6000), languages, files };
}

try {
  let old = new Map();
  try {
    const prev = JSON.parse(await readFile("public/repos.json", "utf8"));
    for (const r of [...prev.own, ...prev.extras]) old.set(`${r.owner.login}/${r.name}`, r);
  } catch { /* first run */ }

  const all = await getJson(`${API}/users/${github.username}/repos?per_page=100&sort=pushed`);
  const eligible = all.filter((r) => !r.fork && !r.archived && r.name !== github.username &&
    !r.name.endsWith(".github.io") && !(github.hide || []).includes(r.name)).slice(0, 30);

  const own = [];
  for (const r of eligible) own.push(await enrich(r, old));

  const extras = [];
  for (const full of github.extraRepos || []) {
    try { extras.push(await enrich(await getJson(`${API}/repos/${full}`), old)); }
    catch (e) { if (e.status === 404) console.warn("Skipped (private or not found):", full); else throw e; }
  }

  await mkdir("public", { recursive: true });
  await writeFile("public/repos.json", JSON.stringify({ generated: new Date().toISOString(), own, extras }));
  console.log(`repos.json written: ${own.length} repos, ${extras.length} extra`);
} catch (e) {
  // Never break the build: the site keeps the previous repos.json (or the live API).
  console.warn("Could not refresh repos.json:", e.message);
}