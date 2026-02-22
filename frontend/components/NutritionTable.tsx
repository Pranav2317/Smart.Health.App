import clsx from "clsx";

export function NutritionTable({
  title,
  data,
  className,
}: {
  title: string;
  data: Record<string, unknown>;
  className?: string;
}) {
  const rows = Object.entries(data ?? {}).filter(([k, v]) => k && v != null && `${v}`.trim() !== "");

  if (rows.length === 0) {
    return (
      <div className={clsx("rounded-2xl border border-border/50 bg-card/60 backdrop-blur-md p-8 shadow-sm", className)}>
        <div className="text-base font-bold text-foreground">{title}</div>
        <div className="mt-2 text-sm text-muted-foreground">No data available.</div>
      </div>
    );
  }

  return (
    <div className={clsx("rounded-2xl border border-border/60 bg-card/60 backdrop-blur-md shadow-sm overflow-hidden", className)}>
      <div className="border-b border-border/40 px-6 py-5 bg-muted/20">
        <div className="text-base font-bold text-foreground">{title}</div>
        <div className="mt-1 text-sm text-muted-foreground">Key values extracted from the label.</div>
      </div>

      {/* Mobile: stacked cards */}
      <div className="grid gap-3 p-4 sm:p-6 md:hidden bg-background/30">
        {rows.map(([k, v]) => (
          <div key={k} className="rounded-xl border border-border/50 bg-card p-4 shadow-sm">
            <div className="text-xs font-medium text-muted-foreground uppercase tracking-wider">{k}</div>
            <div className="mt-1 text-sm font-bold text-foreground break-words">{String(v)}</div>
          </div>
        ))}
      </div>

      {/* Tablet/Desktop: table */}
      <div className="hidden md:block overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="bg-muted/30 border-b border-border/40">
            <tr className="text-left">
              <th className="px-6 py-4 font-semibold text-muted-foreground">Nutrient</th>
              <th className="px-6 py-4 font-semibold text-muted-foreground">Value</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border/30">
            {rows.map(([k, v]) => (
              <tr key={k} className="transition-colors hover:bg-muted/20">
                <td className="px-6 py-4 text-muted-foreground font-medium whitespace-nowrap">{k}</td>
                <td className="px-6 py-4 font-bold text-foreground">{String(v)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
