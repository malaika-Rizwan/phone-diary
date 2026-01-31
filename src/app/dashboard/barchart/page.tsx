"use client";
import React from "react";
import {
  BarChart as ReBarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import {
  PieChart as RePieChart,
  Pie,
  Cell,
  Tooltip as PieTooltip,
  ResponsiveContainer as PieResponsiveContainer,
} from "recharts";

const barData = [
  { category: "Personal", count: 4 },
  { category: "Work", count: 2 },
  { category: "Family", count: 3 },
];

const pieData = [
  { name: "Family", value: 40, color: "#8884d8" },
  { name: "Work", value: 20, color: "#24a8bf" },
  { name: "Personal", value: 40, color: "#7D3A8F" },
];

export default function DashboardPage() {
  return (
    <div
      style={{
        display: "flex",
        gap: "1rem",
        padding: "1rem",
        height: "50vh", // 30% viewport height for wrappers
        width: "99%",
        color: "white",
        background:
          "linear-gradient(135deg, #2b1f44, #0a1320, #121a2e, #2f2443, #211a34)",
      }}
    >
      {/* BarChart wrapper */}
      <div
        style={{
          flex: "0 0 45%",
          backgroundColor: "rgba(63, 62, 62, 0.15)",
          borderRadius: "12px",
          padding: "1rem",
          display: "flex",
          flexDirection: "column",
          justifyContent: "flex-start",
          color: "white",
        }}
      >
        <h2 style={{ margin: 0, marginBottom: "0.5rem" }}>
          Contacts by category
        </h2>
        <div style={{ flex: 1, minHeight: 0 }}>
          <ResponsiveContainer width="100%" height="100%">
            <ReBarChart
              data={barData}
              margin={{ top: 0, right: 0, left: 0, bottom: 5 }}
              barCategoryGap="10%"
            >
              <CartesianGrid strokeDasharray="3 3" stroke="#444" />
              <XAxis
                dataKey="category"
                stroke="#ccc"
                tick={{ fill: "white" }}
                tickLine={false}
              />
              <YAxis
                stroke="#ccc"
                tick={{ fill: "white" }}
                domain={[0, "dataMax + 1"]}
                ticks={[0, 1, 2, 3, 4, 5]}
                tickFormatter={(tick) => tick.toString()}
              />
              <Tooltip
                contentStyle={{ backgroundColor: "#222", borderRadius: "6px" }}
                itemStyle={{ color: "white" }}
              />
              <Bar dataKey="count" fill="#8884d8" />
            </ReBarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* PieChart wrapper */}
      <div
        style={{
          flex: "0 0 47%",
          backgroundColor: "rgba(63, 62, 62, 0.15)",
          borderRadius: "12px",
          padding: "1rem",
          display: "flex",
          flexDirection: "column",
          justifyContent: "flex-start",
          color: "white",
        }}
      >
        <h2 style={{ margin: 0, marginBottom: "0.5rem" }}>Category distribution</h2>
        <div style={{ flex: 1, minHeight: 0 }}>
          <PieResponsiveContainer width="100%" height="100%">
            <RePieChart>
            <Pie
  data={pieData}
  dataKey="value"
  nameKey="name"
  cx="50%"
  cy="50%"
  outerRadius={80}
  label={({ name, percent }) =>
    `${name}: ${(percent ? (percent * 100).toFixed(0) : 0)}%`
  }
  labelLine={false}
>

                {pieData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <PieTooltip
                contentStyle={{ backgroundColor: "#222", borderRadius: "6px" }}
                itemStyle={{ color: "white" }}
              />
            </RePieChart>
          </PieResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
