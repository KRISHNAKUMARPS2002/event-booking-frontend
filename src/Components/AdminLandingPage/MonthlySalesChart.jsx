// src/Components/AdminLandingPage/MonthlySalesChart.jsx
import React from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  ResponsiveContainer,
} from "recharts";
import "./MonthlySalesChart.css";

function MonthlySalesChart({ monthlyData }) {
  return (
    <div className="chartWrapper">
      <div className="chartHeader">
        <h3>Monthly Tickets Sold</h3>
        <div className="chartLegend">
          <span className="dot blue"></span> Tickets Sold
        </div>
      </div>

      <div className="chartBox">
        <ResponsiveContainer width="100%" height={380}>
          <BarChart data={monthlyData} barGap={20}>
            <CartesianGrid stroke="#e5e7eb" strokeDasharray="3 3" />
            <XAxis dataKey="month" tick={{ fill: "#555" }} />
            <YAxis tick={{ fill: "#555" }} />
            <Tooltip cursor={{ fill: "rgba(0,0,0,0.05)" }} />

            <Bar
              dataKey="sold"
              shape={(props) => (
                <rect {...props} fill="#3b82f6" rx="4" ry="4" />
              )}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

export default MonthlySalesChart;
