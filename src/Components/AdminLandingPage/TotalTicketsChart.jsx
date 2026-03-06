// src/Components/AdminLandingPage/TickersChart.jsx
import React from "react";
import { PieChart, Pie, Cell, ResponsiveContainer } from "recharts";
import "./TotalTicketsChart.css";

function TotalTicketsChart({ chartData }) {
  const data = [
    { name: "Tickets Sold", value: chartData.ticketsSold, color: "#3b82f6" },
    { name: "Tickets Left", value: chartData.ticketsLeft, color: "#facc15" },
    {
      name: "Tickets in Cart",
      value: chartData.ticketsInCart,
      color: "#ef4444",
    },
  ];

  const total = data.reduce((sum, item) => sum + item.value, 0) || 1;

  return (
    <div className="chartBox">
      <h3>Total Tickets</h3>
      <div className="donutWrapper">
        <ResponsiveContainer width="80%" height={200}>
          <PieChart>
            <Pie
              data={data}
              innerRadius={60}
              outerRadius={90}
              paddingAngle={2}
              dataKey="value"
            >
              {data.map((entry, index) => (
                <Cell key={index} fill={entry.color} />
              ))}
            </Pie>
          </PieChart>
        </ResponsiveContainer>
      </div>

      <div className="legendWrapper">
        {data.map((item, index) => (
          <div className="legendRow" key={index}>
            <div className="legendLeft">
              <span
                className="legendDot"
                style={{ background: item.color }}
              ></span>
              <span>{item.name}</span>
            </div>
            <span className="legendPercent">
              {((item.value / total) * 100).toFixed(1)}%
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default TotalTicketsChart;
