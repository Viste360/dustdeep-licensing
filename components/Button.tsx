import { cn } from "@/lib/utils";

export function Button({
  children,
  className,
  href,
  onClick,
  type="button",
  disabled,
}: {
  children: React.ReactNode;
  className?: string;
  href?: string;
  onClick?: () => void;
  type?: "button" | "submit";
  disabled?: boolean;
}) {
  const base = "inline-flex items-center justify-center rounded-xl px-4 py-2 text-sm font-medium transition border border-zinc-800 bg-zinc-100 text-zinc-950 hover:bg-white disabled:opacity-50 disabled:pointer-events-none";
  if (href) {
    return <a className={cn(base, className)} href={href}>{children}</a>;
  }
  return <button className={cn(base, className)} onClick={onClick} type={type} disabled={disabled}>{children}</button>;
}
