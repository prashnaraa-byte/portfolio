// Put your own text here. Key = exact GitHub repo name. Anything you leave out falls back to
// the repo's GitHub description / README. "details" supports Markdown and is shown in the popup.
export const overrides = {
    "weather-report": {
        title: "Weather Report",
        desc: "A Python program that generates a weather report.",
        tags: ["Python"],
        details:
            "## What it does\nA Python script (`weather_report.py`) that produces a weather report.\n\n## Tools used\n- Python\n\n## What I learned\n[Add 1-2 lines: where the weather data comes from and what the report shows.]",
    },
    "adclass": {
        title: "AdClass",
        desc: "Coursework repository with Python practice programs, starting with a prime number checker.",
        tags: ["Python"],
        details:
            "## What it is\nA class project repository. It currently contains `prime-number.py`, a Python program about prime numbers.\n\n## Tools used\n- Python\n\n## What I learned\n[Add 1-2 lines: how the program works and what concept it practiced.]",
    },
};

// Projects added by hand. They are ALWAYS shown, even for private repos or repos owned by someone else,
// and they don't depend on GitHub's API. Leave repo: "" if the repo is private (the Code button is then hidden).
export const manualProjects = [
    {
        title: "Autofit (team project)",
        desc: "[One sentence: what Autofit does and who it is for.]",
        tags: ["Team project"],            // add the tools, e.g. "Python", "React", "Arduino"
        repo: "https://github.com/hwangjh0220/Autofit_teamproject",
        live: "",
        details:
            "## What it does\n[Explain the project in 2-3 sentences.]\n\n## My role\n[What you built or worked on in the team.]\n\n## Tools used\n- [Tool 1]\n- [Tool 2]\n\n## What I learned\n[1-2 lines.]",
    },
    {
        title: "Minigame (team project)",
        desc: "[One sentence: what the minigame is and how it is played.]",
        tags: ["Team project"],
        repo: "https://github.com/hwangjh0220/minigame_poject",
        live: "",
        details:
            "## What it does\n[Explain the game in 2-3 sentences.]\n\n## My role\n[What you built or worked on in the team.]\n\n## Tools used\n- [Tool 1]\n- [Tool 2]\n\n## What I learned\n[1-2 lines.]",
    },
];