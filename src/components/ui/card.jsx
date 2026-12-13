import { cn } from "@/lib/utils";
export default function Card({ className, children, ...rest }) {
  return <div className={cn("relative overflow-hidden rounded-xl border border-ink/10 bg-card p-6", className)} {...rest}>{children}</div>;
}