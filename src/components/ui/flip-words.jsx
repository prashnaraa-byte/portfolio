import { useEffect, useState } from "react";
export default function FlipWords({ words, interval = 2200 }) {
  const [i, setI] = useState(0);
  useEffect(() => { const t = setInterval(() => setI((n) => (n + 1) % words.length), interval); return () => clearInterval(t); }, [words, interval]);
  return <span key={i} className="inline-block text-cobalt" aria-live="polite">{words[i]}</span>;
}
