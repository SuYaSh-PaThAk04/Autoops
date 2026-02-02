export const kpiData = {
  revenue: {
    title: "Revenue",
    value: 128430,
    deltaPct: 12.4,
  },
  orders: {
    title: "Orders",
    value: 1832,
    deltaPct: -3.1,
  },
  customers: {
    title: "New Customers",
    value: 214,
    deltaPct: 5.8,
  },
  churn: {
    title: "Churn Rate",
    value: 2.4,
    deltaPct: -0.4,
  },
};

export const revenueSeries = Array.from({ length: 30 }).map((_, i) => {
  const base = 3500 + Math.sin(i / 4) * 400;
  const noise = Math.random() * 350;
  return {
    day: `Day ${i + 1}`,
    revenue: Math.round(base + noise),
    orders: Math.round(35 + Math.sin(i / 5) * 8 + Math.random() * 10),
  };
});

export const ordersTable = Array.from({ length: 20 }).map((_, i) => ({
  id: `ORD-${1000 + i}`,
  customer: ["Aarav", "Neha", "Saanvi", "Rohit", "Ishaan"][i % 5],
  amount: Math.round(1200 + Math.random() * 5000),
  status: ["Paid", "Pending", "Failed"][i % 3],
  date: new Date(Date.now() - i * 86400000).toLocaleDateString(),
}));
