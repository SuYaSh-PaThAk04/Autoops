"use client";

import Card from "../../../components/ui/Card";
import { revenueSeries } from "../../../mock/data";
import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
} from "recharts";

type Props = {
  chartType: "line" | "bar" | "pie";
  metric: string;
  range: string;
};

const PIE_COLORS = ["#60a5fa", "#34d399", "#fbbf24", "#f87171"]; // ok to hardcode for charts

export default function ChartViewer({ chartType, metric, range }: Props) {
  const title = `${metric.toUpperCase()} (${range})`;

  const pieData = [
    { name: "Online", value: 54 },
    { name: "Retail", value: 23 },
    { name: "Partners", value: 15 },
    { name: "Other", value: 8 },
  ];

  return (
    <Card>
      <div className="flex items-center justify-between">
        <div>
          <div className="text-xs text-zinc-400">Chart</div>
          <div className="mt-1 text-base font-semibold">{title}</div>
        </div>
        <div className="text-xs text-zinc-500">Auto-rendered</div>
      </div>

      <div className="mt-4 h-[280px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          {chartType === "line" ? (
            <LineChart data={revenueSeries}>
              <XAxis dataKey="day" hide />
              <YAxis hide />
              <Tooltip />
              <Line type="monotone" dataKey="revenue" strokeWidth={2} dot={false} />
            </LineChart>
          ) : chartType === "bar" ? (
            <BarChart data={revenueSeries}>
              <XAxis dataKey="day" hide />
              <YAxis hide />
              <Tooltip />
              <Bar dataKey="orders" />
            </BarChart>
          ) : (
            <PieChart>
              <Tooltip />
              <Pie
                data={pieData}
                dataKey="value"
                nameKey="name"
                innerRadius={55}
                outerRadius={90}
                paddingAngle={2}
              >
                {pieData.map((_, idx) => (
                  <Cell key={idx} fill={PIE_COLORS[idx % PIE_COLORS.length]} />
                ))}
              </Pie>
            </PieChart>
          )}
        </ResponsiveContainer>
      </div>
    </Card>
  );
}
