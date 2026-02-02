import Card from "../../../components/ui/Card";
import { kpiData } from "../../../mock/data";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";

export default function KPIGrid({ metric }: { metric: string }) {
  // show all KPI cards (metric can be used later by Tambo)
  const cards = Object.values(kpiData);

  return (
    <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-4">
      {cards.map((c) => {
        const positive = c.deltaPct >= 0;

        return (
          <Card key={c.title}>
            <div className="flex items-start justify-between">
              <div>
                <div className="text-xs text-zinc-400">{c.title}</div>
                <div className="mt-1 text-2xl font-semibold">
                  {typeof c.value === "number" ? c.value.toLocaleString() : c.value}
                </div>
              </div>

              <div
                className={[
                  "rounded-full border px-2 py-1 text-xs font-medium",
                  positive
                    ? "border-emerald-700/40 bg-emerald-900/20 text-emerald-300"
                    : "border-red-700/40 bg-red-900/20 text-red-300",
                ].join(" ")}
              >
                <span className="inline-flex items-center gap-1">
                  {positive ? (
                    <ArrowUpRight size={14} />
                  ) : (
                    <ArrowDownRight size={14} />
                  )}
                  {positive ? "+" : ""}
                  {c.deltaPct}%
                </span>
              </div>
            </div>

            <div className="mt-4 text-xs text-zinc-500">
              Compared to previous period
            </div>
          </Card>
        );
      })}
    </div>
  );
}
