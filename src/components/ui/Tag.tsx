export function Tag({ children }: { children: string }) {
  return (
    <span className="inline-flex items-center rounded-full border border-[var(--color-stone-300)] bg-[var(--color-cream-50)] px-3 py-1 text-xs font-medium text-[var(--color-walnut-700)]">
      {children}
    </span>
  );
}
