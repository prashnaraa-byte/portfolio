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
        title: "WearCast (team project)",
        desc: "A Python Telegram bot that checks the weather and air quality every morning and recommends what to wear from your own closet.",
        tags: ["Python", "Telegram Bot API", "Weather API", "Team project"],
        repo: "https://github.com/hwangjh0220/Autofit_teamproject",
        live: "",
        details: `## What it does
WearCast is an automated Python project. Every morning it collects the short-term forecast from the Korea Meteorological Administration (temperature, rain type, wind speed) and air quality data from AirKorea (fine dust PM10 and ultrafine dust PM2.5). It then picks the best outfit from the user's real wardrobe and sends a morning briefing through a Telegram bot.

## Key features
- **Live weather and air quality:** temperature, daily high and low, rain type and wind speed from the weather API, and PM10 and PM2.5 grades from the air quality API.
- **Location-based coordinates:** a Lambert conformal conic projection converts latitude and longitude into the weather service's grid coordinates (nx, ny) automatically.
- **Closet-based recommendations:** instead of generic advice, it filters the user's own clothing list (closet.json) into tops, bottoms and outerwear that suit the temperature.
- **Smart reminders:** it suggests taking an umbrella based on rain probability, and recommends a KF94 or KF80 mask based on dust levels.
- **Unattended automation:** it runs through the Telegram Bot API, so tokens don't expire, and it can send the briefing to a whole team group chat in a readable Markdown card.
- **Scheduling and security:** the schedule library triggers the pipeline at a set time (for example 07:30), and python-dotenv keeps API keys and the bot token out of the code in a .env file.

## Tools used
- Python
- Telegram Bot API
- Korea Meteorological Administration forecast API
- AirKorea air quality API
- schedule, python-dotenv
- JSON data for the closet inventory

## My role
[Add what you built in the team, for example the weather module, the closet filter, or the Telegram bot.]`,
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