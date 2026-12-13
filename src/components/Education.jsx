import { education } from "@/data";
import Section from "./Section";
export default function Education() {
  return (
    <Section id="education" title="Education">
      {education.map((e) => (
        <div key={e.school}>
          <h3 className="font-display text-xl font-extrabold">{e.school}</h3>
          <p>{e.degree}, {e.period}</p>
        </div>
      ))}
    </Section>
  );
}
