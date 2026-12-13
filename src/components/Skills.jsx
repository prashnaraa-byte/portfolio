import { skills } from "@/data";
import Section from "./Section";
import Badge from "./ui/badge";
export default function Skills() {
  return (
    <Section id="skills" title="Skills">
      <div className="space-y-6">
        {Object.entries(skills).map(([group, items]) => (
          <div key={group} className="grid gap-3 sm:grid-cols-[140px_1fr]">
            <h3 className="font-medium">{group}</h3>
            <div className="flex flex-wrap gap-2">{items.map((s) => <Badge key={s}>{s}</Badge>)}</div>
          </div>
        ))}
      </div>
    </Section>
  );
}
