"use client";

import { useDashboardStore } from "./dashboard.store";

import KPIGrid from "./components/KPIGrid";
import ChartViewer from "./components/ChartViewer";
import DataTableViewer from "./components/DataTableViewer";
import AlertPanel from "./components/AlertPanel";
import EmailComposer from "./components/EmailComposer";
import ExportReportModal from "./components/ExportReportModal";
import Card from "./../../components/ui/Card";

export default function DashboardCanvas() {
  const blocks = useDashboardStore((s) => s.blocks);

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h1 className="text-xl font-semibold">AutoOps Dashboard</h1>
        <span className="text-xs text-zinc-400">Generative UI Canvas</span>
      </div>

      {blocks.length === 0 ? (
        <Card>
          <div className="text-zinc-400">
            Ask something like:
            <div className="mt-3 space-y-1 text-sm text-zinc-300">
              <div>• "Show revenue last 30 days"</div>
              <div>• "Find anomalies in orders"</div>
              <div>• "Export report as PDF"</div>
              <div>• "Draft email to finance team"</div>
            </div>
          </div>
        </Card>
      ) : (
        <div className="space-y-3">
          {blocks.map((b, idx) => {
            if (b.type === "kpi") return <KPIGrid key={idx} {...b.props} />;
            if (b.type === "chart") return <ChartViewer key={idx} {...b.props} />;
            if (b.type === "table") return <DataTableViewer key={idx} {...b.props} />;
            if (b.type === "alerts") return <AlertPanel key={idx} {...b.props} />;
            if (b.type === "email") return <EmailComposer key={idx} {...b.props} />;
            if (b.type === "export") return <ExportReportModal key={idx} {...b.props} />;
            return null;
          })}
        </div>
      )}
    </div>
  );
}
