export const profile = {
  name: "PRASHNA SINGH",
  role: "Computer Engineering student at KOREATECH",
  words: ["web apps", "embedded systems", "clean code", "useful tools"],
  intro: "I'm a computer engineering student in South Korea. I like building things that run, from small web apps to hardware projects.",
  email: "prashnaraa@gmail.com",
  github: "https://github.com/prashnaraa-byte",
  linkedin: "https://www.linkedin.com/in/YOUR_LINKEDIN",
};
export const projects = [
  { title: "Project one", desc: "One sentence on the problem it solves and who uses it.", tags: ["React", "Node.js"], repo: "https://github.com/YOUR_USERNAME/project-one", live: "" },
  { title: "Project two", desc: "One sentence on what you built and what you learned.", tags: ["C", "Linux"], repo: "https://github.com/YOUR_USERNAME/project-two", live: "" },
  { title: "Project three", desc: "One sentence on the hardware or system you designed.", tags: ["Arduino", "C++"], repo: "https://github.com/YOUR_USERNAME/project-three", live: "" },
];
export const skills = {
  Languages: ["C", "C++", "Python", "Java", "JavaScript"],
  Web: ["React", "Tailwind CSS", "Node.js", "HTML/CSS"],
  Tools: ["Git", "Linux", "Docker", "VS Code"],
};
export const experience = [
  { title: "Role or club", org: "Organization", period: "2026", points: ["What you did, with a number if you can.", "What you shipped or learned."] },
];
export const education = [
  { school: "Korea University of Technology and Education (KOREATECH)", degree: "B.S. in Computer Engineering", period: "2024 - present" },
];

// GitHub sync: projects are pulled live from your public repos.
// Tip: add the topic "portfolio" to the repos you want shown. If none have it,
// the most-starred, most recently updated repos are shown instead.
export const github = {
  username: "prashnaraa-byte",
  max: 100,
  topic: "",
  hide: [],
  extraRepos: [],
};
