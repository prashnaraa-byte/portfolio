export default function Meteors({ count = 14 }) {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      {Array.from({ length: count }).map((_, i) => (
        <span key={i} className="absolute h-0.5 w-0.5 rotate-[215deg] animate-meteor rounded-full bg-cobalt"
          style={{ top: `${(i * 37) % 60 - 10}%`, left: `${(i * 53) % 100}%`, animationDelay: `${(i % 7) * 0.8}s`, animationDuration: `${4 + (i % 5)}s` }}>
          <span className="absolute top-1/2 -z-10 h-px w-[60px] -translate-y-1/2 bg-gradient-to-r from-cobalt to-transparent" />
        </span>
      ))}
    </div>
  );
}