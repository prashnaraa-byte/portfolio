import { useEffect, useState } from "react";
import { Sun, Moon } from "lucide-react";

export default function ThemeToggle() {
    const [dark, setDark] = useState(() => document.documentElement.classList.contains("dark"));

    useEffect(() => {
        document.documentElement.classList.toggle("dark", dark);
        try { localStorage.setItem("theme", dark ? "dark" : "light"); } catch { /* storage blocked */ }
    }, [dark]);

    return (
        <button
            onClick={() => setDark((d) => !d)}
            aria-label={dark ? "Switch to light theme" : "Switch to dark theme"}
            title={dark ? "Light theme" : "Dark theme"}
            className="rounded-lg border border-ink/20 p-2 hover:border-cobalt hover:text-cobalt"
        >
            {dark ? <Sun size={18} /> : <Moon size={18} />}
        </button>
    );
}