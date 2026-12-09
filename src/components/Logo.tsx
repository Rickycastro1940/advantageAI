import Link from "next/link";

export function LogoMark({ className = "h-9 w-9" }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
      <path d="M24 4 44 22v9L24 13 4 31v-9z" fill="#4ade80" />
      <path d="M24 19 44 37v9L24 28 4 46v-9z" fill="#22a65a" />
    </svg>
  );
}

export function Logo() {
  return (
    <Link href="/" className="flex items-center gap-3" aria-label="Advantage AI Solutions home">
      <LogoMark className="h-10 w-10" />
      <span className="font-display text-base font-bold leading-[1.05] text-brand">
        Advantage
        <br />
        AI Solutions
      </span>
    </Link>
  );
}
