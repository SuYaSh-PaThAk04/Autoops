import Card from "../../../components/ui/Card";
import { ordersTable } from "../../../mock/data.ts";

type Props = {
  dataset: "orders" | "customers";
  limit?: number;
};

export default function DataTableViewer({ dataset, limit = 10 }: Props) {
  const rows = ordersTable.slice(0, limit);

  return (
    <Card>
      <div className="flex items-center justify-between">
        <div>
          <div className="text-xs text-zinc-400">Table</div>
          <div className="mt-1 text-base font-semibold">
            Dataset: {dataset.toUpperCase()}
          </div>
        </div>
        <div className="text-xs text-zinc-500">{rows.length} rows</div>
      </div>

      <div className="mt-4 overflow-auto rounded-xl border border-zinc-800">
        <table className="w-full text-sm">
          <thead className="bg-zinc-900/60 text-zinc-300">
            <tr>
              <th className="px-3 py-2 text-left font-medium">Order ID</th>
              <th className="px-3 py-2 text-left font-medium">Customer</th>
              <th className="px-3 py-2 text-left font-medium">Amount</th>
              <th className="px-3 py-2 text-left font-medium">Status</th>
              <th className="px-3 py-2 text-left font-medium">Date</th>
            </tr>
          </thead>

          <tbody>
            {rows.map((r) => (
              <tr key={r.id} className="border-t border-zinc-800">
                <td className="px-3 py-2">{r.id}</td>
                <td className="px-3 py-2">{r.customer}</td>
                <td className="px-3 py-2">₹ {r.amount.toLocaleString()}</td>
                <td className="px-3 py-2">
                  <span
                    className={[
                      "rounded-full border px-2 py-0.5 text-xs",
                      r.status === "Paid"
                        ? "border-emerald-700/40 bg-emerald-900/20 text-emerald-300"
                        : r.status === "Failed"
                        ? "border-red-700/40 bg-red-900/20 text-red-300"
                        : "border-yellow-700/40 bg-yellow-900/20 text-yellow-300",
                    ].join(" ")}
                  >
                    {r.status}
                  </span>
                </td>
                <td className="px-3 py-2 text-zinc-400">{r.date}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Card>
  );
}
