"use client";

import { useState } from "react";
import Card from "../../../components/ui/Card";
import { Download, FileText } from "lucide-react";

export default function ExportReportModal({ format }: { format: "pdf" | "csv" }) {
  const [status, setStatus] = useState<"idle" | "exporting" | "done">("idle");

  async function exportReport() {
    setStatus("exporting");
    await new Promise((r) => setTimeout(r, 900));
    setStatus("done");
  }

  return (
    <Card>
      <div className="flex items-start justify-between gap-4">
        <div className="flex items-center gap-2">
          <FileText size={18} />
          <div>
            <div className="font-semibold">Export Report</div>
            <div className="mt-1 text-sm text-zinc-400">
              Format: <span className="text-zinc-200">{format.toUpperCase()}</span>
            </div>
          </div>
        </div>

        <button
          className="inline-flex items-center gap-2 rounded-lg bg-white px-3 py-2 text-xs font-medium text-black"
          onClick={exportReport}
          disabled={status === "exporting"}
        >
          <Download size={14} />
          {status === "idle" && "Export"}
          {status === "exporting" && "Exporting..."}
          {status === "done" && "Exported ✅"}
        </button>
      </div>
    </Card>
  );
}
