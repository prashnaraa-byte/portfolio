import { writeFile, mkdir } from "node:fs/promises";
import { github } from "../src/data.js";

const headers = { Accept: "application/vnd.github+json", "User-Agent": "portfolio-sync" };
if (process.env.GITHUB_TOKEN) headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;

const slim = (r) => ({
  name: r.name, owner: { login: r.owner.login }, description: r.description, language: r.language,
  topics: r.topics || [], html_url: r.html_url, homepage: r.homepage, stargazers_count: r.stargazers_count,
  forks_count: r.forks_count, pushed_at: r.pushed_at, license: r.license ? { spdx_id: r.license.spdx_id } : null,
  fork: r.fork, archived: r.archived,
});

async function get(url) {
  const res = await fetch(url, { headers });
  if (!res.ok) throw new Error(`${res.status} for ${url}`);
  return res.json();
}

try {
  const own = await get(`https://api.github.com/users/${github.username}/repos?per_page=100&sort=pushed`);
  const extras = [];
  for (const full of github.extraRepos || []) {
    try { extras.push(await get(`https://api.github.com/repos/${full}`)); } catch (e) { console.warn("Skipped", full, e.message); }
  }
  await mkdir("public", { recursive: true });
  await writeFile("public/repos.json", JSON.stringify({ generated: new Date().toISOString(), own: own.map(slim), extras: extras.map(slim) }));
  console.log(`repos.json written: ${own.length} repos, ${extras.length} extra`);
} catch (e) {
  console.warn("Could not refresh repos.json:", e.message);
}
