"use client";

import DashboardLayout from "@/components/DashboardLayout";
import {
  Building,
  Layers,
  FileText,
  AlertCircle,
} from "lucide-react";
import {
  Area,
  AreaChart,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";

const stats = [
  { label: "Total Property", value: "8", icon: Building, color: "bg-blue-100 text-blue-600" },
  { label: "Total Unit", value: "16", icon: Layers, color: "bg-amber-100 text-amber-600" },
  { label: "Total Invoice", value: "$67593", icon: FileText, color: "bg-slate-200 text-slate-700" },
  { label: "Total Expense", value: "$42652", icon: AlertCircle, color: "bg-red-100 text-red-600" },
];

const chartData = [
  { month: "Jan", income: 800, expense: 600 },
  { month: "Feb", income: 950, expense: 750 },
  { month: "Mar", income: 1800, expense: 1500 },
  { month: "Apr", income: 1600, expense: 1400 },
  { month: "May", income: 1900, expense: 1600 },
  { month: "Jun", income: 2100, expense: 1800 },
  { month: "Jul", income: 2300, expense: 1900 },
  { month: "Aug", income: 2500, expense: 2100 },
  { month: "Sep", income: 2700, expense: 2300 },
  { month: "Oct", income: 2900, expense: 2500 },
  { month: "Nov", income: 3200, expense: 2800 },
  { month: "Dec", income: 3500, expense: 3100 },
];

export default function DashboardPage() {
  return (
    <DashboardLayout>
      {/* Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6 mb-8">
        {stats.map((stat) => (
          <div
            key={stat.label}
            className="bg-card rounded-xl p-6 flex items-center gap-4 card-elevated"
          >
            <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${stat.color}`}>
              <stat.icon className="w-6 h-6" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">{stat.label}</p>
              <p className="text-2xl font-bold text-foreground">{stat.value}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Analysis Chart */}
      <div className="bg-card rounded-xl p-6 card-elevated">
        <div className="mb-6">
          <h3 className="text-lg font-bold text-foreground">Analysis Report</h3>
          <p className="text-sm text-muted-foreground">Income and Expense Overview</p>
        </div>
        <ResponsiveContainer width="100%" height={400}>
          <AreaChart data={chartData}>
            <defs>
              <linearGradient id="colorIncome" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="hsl(168, 55%, 38%)" stopOpacity={0.3} />
                <stop offset="95%" stopColor="hsl(168, 55%, 38%)" stopOpacity={0} />
              </linearGradient>
              <linearGradient id="colorExpense" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="hsl(210, 25%, 30%)" stopOpacity={0.3} />
                <stop offset="95%" stopColor="hsl(210, 25%, 30%)" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="hsl(210, 15%, 90%)" />
            <XAxis
              dataKey="month"
              tick={{ fontSize: 12, fill: "hsl(210, 10%, 50%)" }}
              axisLine={false}
              tickLine={false}
            />
            <YAxis
              tick={{ fontSize: 12, fill: "hsl(210, 10%, 50%)" }}
              axisLine={false}
              tickLine={false}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: "hsl(0, 0%, 100%)",
                border: "1px solid hsl(210, 15%, 90%)",
                borderRadius: "8px",
                boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
              }}
            />
            <Legend />
            <Area
              type="monotone"
              dataKey="income"
              name="Total Income"
              stroke="hsl(168, 55%, 38%)"
              fillOpacity={1}
              fill="url(#colorIncome)"
              strokeWidth={2}
            />
            <Area
              type="monotone"
              dataKey="expense"
              name="Total Expense"
              stroke="hsl(210, 25%, 30%)"
              fillOpacity={1}
              fill="url(#colorExpense)"
              strokeWidth={2}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </DashboardLayout>
  );
}
