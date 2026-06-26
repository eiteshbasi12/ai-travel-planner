"use client";

import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from "recharts";
import { Lightbulb, TrendingDown, TrendingUp, Wallet } from "lucide-react";
import { formatMoney, type BudgetBreakdown as Budget } from "@/lib/types";

const COLORS = [
  "#1f59eb",
  "#3478f6",
  "#599dff",
  "#8ec1ff",
  "#f59e0b",
  "#10b981",
  "#ec4899",
  "#8b5cf6",
];

export default function BudgetBreakdown({
  budget,
  currency,
  requestedBudget,
}: {
  budget: Budget;
  currency: string;
  requestedBudget: number;
}) {
  const categoriesTotal = budget.categories.reduce((sum, c) => sum + c.amount, 0);
  const planTotal = budget.total || categoriesTotal;
  const underBudget = planTotal <= requestedBudget;
  const diff = Math.abs(requestedBudget - planTotal);

  const chartData = budget.categories.map((c) => ({
    name: c.category,
    value: c.amount,
  }));

  return (
    <div className="grid gap-6 lg:grid-cols-5">
      <div className="lg:col-span-3 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
        <div className="mb-4 flex items-center justify-between">
          <h3 className="flex items-center gap-2 text-base font-semibold text-slate-900">
            <Wallet className="h-4 w-4 text-brand-600" /> Budget breakdown
          </h3>
          <span
            className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-medium ${
              underBudget ? "bg-emerald-100 text-emerald-700" : "bg-amber-100 text-amber-700"
            }`}
          >
            {underBudget ? (
              <TrendingDown className="h-3.5 w-3.5" />
            ) : (
              <TrendingUp className="h-3.5 w-3.5" />
            )}
            {underBudget ? "Under" : "Over"} by {formatMoney(diff, currency)}
          </span>
        </div>

        <div className="flex flex-col items-center gap-4 sm:flex-row">
          <div className="relative h-52 w-52 shrink-0">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={chartData}
                  dataKey="value"
                  nameKey="name"
                  cx="50%"
                  cy="50%"
                  innerRadius={58}
                  outerRadius={88}
                  paddingAngle={2}
                  stroke="none"
                >
                  {chartData.map((_, i) => (
                    <Cell key={i} fill={COLORS[i % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip
                  formatter={(value: number) => formatMoney(value, currency)}
                  contentStyle={{
                    borderRadius: 12,
                    border: "1px solid #e2e8f0",
                    fontSize: 12,
                  }}
                />
              </PieChart>
            </ResponsiveContainer>
            <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
              <span className="text-xs text-slate-400">Total</span>
              <span className="text-lg font-bold text-slate-900">
                {formatMoney(planTotal, currency)}
              </span>
            </div>
          </div>

          <ul className="w-full space-y-2">
            {budget.categories.map((c, i) => (
              <li key={c.category} className="flex items-center gap-3">
                <span
                  className="h-2.5 w-2.5 shrink-0 rounded-full"
                  style={{ backgroundColor: COLORS[i % COLORS.length] }}
                />
                <span className="flex-1 text-sm text-slate-700">{c.category}</span>
                <span className="text-sm font-semibold text-slate-900">
                  {formatMoney(c.amount, currency)}
                </span>
                <span className="w-12 text-right text-xs text-slate-400">
                  {planTotal > 0 ? Math.round((c.amount / planTotal) * 100) : 0}%
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="lg:col-span-2 space-y-4">
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <span className="text-sm text-slate-500">Your budget</span>
            <span className="font-semibold text-slate-900">
              {formatMoney(requestedBudget, currency)}
            </span>
          </div>
          <div className="mt-2 h-2 overflow-hidden rounded-full bg-slate-100">
            <div
              className={`h-full rounded-full ${underBudget ? "bg-emerald-500" : "bg-amber-500"}`}
              style={{
                width: `${Math.min(100, (planTotal / Math.max(requestedBudget, 1)) * 100)}%`,
              }}
            />
          </div>
          <div className="mt-2 flex items-center justify-between text-xs text-slate-500">
            <span>Planned: {formatMoney(planTotal, currency)}</span>
            <span>~{formatMoney(budget.perDay || 0, currency)}/day</span>
          </div>
        </div>

        {budget.tips?.length > 0 && (
          <div className="rounded-2xl border border-amber-200 bg-amber-50 p-5">
            <h4 className="mb-2 flex items-center gap-2 text-sm font-semibold text-amber-800">
              <Lightbulb className="h-4 w-4" /> Money-saving tips
            </h4>
            <ul className="space-y-2">
              {budget.tips.map((tip, i) => (
                <li key={i} className="flex gap-2 text-sm text-amber-900">
                  <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-amber-500" />
                  {tip}
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </div>
  );
}
