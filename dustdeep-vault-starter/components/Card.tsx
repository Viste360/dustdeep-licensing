import { cn } from "@/lib/utils";

export function Card({ children, className }: { children: React.ReactNode; className?: string }) {
  return <div className={cn("rounded-2xl border border-zinc-800 bg-zinc-950/40 p-5 shadow-sm", className)}>{children}</div>;
}
