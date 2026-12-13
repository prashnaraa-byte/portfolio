import { Mail, Github, Linkedin } from "lucide-react";
import { profile } from "@/data";
import Section from "./Section";
export default function Contact() {
  const item = "flex items-center gap-2 rounded-lg border border-ink/30 px-5 py-3 hover:border-cobalt hover:text-cobalt";
  return (
    <Section id="contact" title="Contact">
      <p className="mb-6 max-w-lg">Open to internships, collaborations and good ideas. Email is the fastest way to reach me.</p>
      <div className="flex flex-wrap gap-3">
        <a className={item} href={`mailto:${profile.email}`}><Mail size={18} /> Email</a>
        <a className={item} href={profile.github}><Github size={18} /> GitHub</a>
        <a className={item} href={profile.linkedin}><Linkedin size={18} /> LinkedIn</a>
      </div>
    </Section>
  );
}
