import Card from "../../../components/ui/Card";
import { AlertTriangle, ShieldAlert } from "lucide-react";

export default function AlertPanel({ severity }: { severity: "low" | "medium" | "high" }) {
  const meta =
    severity === "high"
      ? {
          title: "Critical incident detected",
          desc: "Spike in failed payments detected in last 3 hours.",
          icon: <ShieldAlert size={18} />,
          badge: "HIGH",
          cls: "border-red-700/40 bg-red-900/20 text-red-300",
        }
      : severity === "medium"
      ? {
          title: "Potential anomaly",
          desc: "Order volume dropped unexpectedly today.",
          icon: <AlertTriangle size={18} />,
          badge: "MEDIUM",
          cls: "border-yellow-700/40 bg-yellow-900/20 text-yellow-300",
        }
      : {
          title: "All systems stable",
          desc: "No unusual incidents in your monitored metrics.",
          icon: <AlertTriangle size={18} />,
          badge: "LOW",
          cls: "border-emerald-700/40 bg-emerald-900/20 text-emerald-300",
        };

  return (
    <Card>
      <div className="flex items-start justify-between gap-4">
        <div className="flex items-center gap-2">
          {meta.icon}
          <div>
            <div className="font-semibold">{meta.title}</div>
            <div className="mt-1 text-sm text-zinc-400">{meta.desc}</div>
          </div>
        </div>

        <div className={`rounded-full border px-2 py-1 text-xs font-medium ${meta.cls}`}>
          {meta.badge}
        </div>
      </div>
    </Card>
  );
}
