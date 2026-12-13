import { profile } from "@/data";
import FlipWords from "@/components/ui/flip-words";
import Meteors from "@/components/ui/meteors";
export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden bg-gradient-to-br from-paper via-card to-chip">
      <Meteors />
      <div className="relative mx-auto max-w-5xl px-6 py-28 sm:py-40">
        <h1 className="font-display text-5xl font-extrabold leading-[1.05] sm:text-7xl">
          I build <FlipWords words={profile.words} />
        </h1>
        <p className="mt-6 max-w-xl text-lg">{profile.intro}</p>
        <div className="mt-8 flex gap-3">
          <a href="#projects" className="rounded-lg bg-ink px-5 py-3 text-paper hover:bg-cobalt">See my projects</a>
          <a href="#contact" className="rounded-lg border border-ink/30 px-5 py-3 hover:border-cobalt hover:text-cobalt">Contact me</a>
        </div>
      </div>
    </section>
  );
}