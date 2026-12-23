export function Wave({ className = "" }: { className?: string }) {
  return <svg className={`wave ${className}`} viewBox="0 0 96 18" fill="none" aria-hidden="true">
    <path d="M2 13c9 0 13-3 18-8 4-4 11-3 11 2 0 4-5 5-7 2 3 6 13 6 20-1 5-5 13-5 14 1 0 4-5 5-7 2 3 6 13 6 20-1 6-6 12-6 23-3" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
  </svg>;
}
