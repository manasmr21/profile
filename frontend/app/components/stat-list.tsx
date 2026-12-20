import type { ProfileTab } from "../profile";

export function StatList({ rows }: Pick<ProfileTab, "rows">) {
  return (
    <dl className="grid h-full auto-rows-fr">
      {rows.map(([label, value]) => (
        <div
          key={label}
          className="stat-row grid min-h-10 grid-cols-[11ch_1fr] items-center gap-3 border-b-2 py-1 text-[clamp(0.75rem,3.65vw,1rem)] leading-snug font-medium md:min-h-[max(2.5rem,4.6cqw)] md:grid-cols-[33%_1fr] md:gap-[0.7cqw] md:px-[0.7cqw] md:text-[max(1rem,2.15cqw)]"
        >
          <dt>{label}</dt>
          <dd className="font-sans text-[1.075em] font-bold">
            {typeof value === "string" ? value : (
              <span className="grid">
                <span className="light-only [grid-area:1/1]">{value.light}</span>
                <span className="dark-only [grid-area:1/1]">{value.dark}</span>
              </span>
            )}
          </dd>
        </div>
      ))}
    </dl>
  );
}
