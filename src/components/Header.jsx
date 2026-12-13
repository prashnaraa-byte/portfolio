import { profile } from "@/data";
import ThemeToggle from "@/components/ui/ThemeToggle";
const links = ["projects", "skills", "experience", "education", "contact"];
export default function Header() {
  return (
    <header className="sticky top-0 z-20 border-b border-ink/10 bg-paper/90 backdrop-blur">
      <nav className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
        <a href="#top" className="font-display text-lg font-extrabold">{profile.name}</a>
        <div className="flex items-center gap-6">
          <ul className="hidden gap-6 text-sm sm:flex">
            {links.map((l) => <li key={l}><a className="capitalize hover:text-cobalt" href={`#${l}`}>{l}</a></li>)}
          </ul>
          <ThemeToggle />
        </div>
      </nav>
    </header>
  );
}