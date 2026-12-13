import { experience } from "@/data";
import Section from "./Section";
export default function Experience() {
  return (
    <Section id="experience" title="Experience">
      <ol className="space-y-8 border-l-2 border-mist pl-6">
        {experience.map((e) => (
          <li key={e.title}>
            <p className="text-sm">{e.period}</p>
            <h3 className="font-display text-xl font-extrabold">{e.title}, {e.org}</h3>
            <ul className="mt-2 list-disc pl-5">{e.points.map((p) => <li key={p}>{p}</li>)}</ul>
          </li>
        ))}
      </ol>
    </Section>
  );
}
