// src/Components/AdminLandingPage/RecentTickets.jsx
import React from "react";
import "./RecentTicketsTable.css";

function RecentTicketsTable({ tickets }) {
  if (!tickets || tickets.length === 0) {
    return (
      <div className="tableBox">
        <h3>Recent Tickets</h3>
        <p className="text-gray-500 mt-4 text-center">
          No recent bookings found.
        </p>
      </div>
    );
  }

  return (
    <div className="tableBox overflow-x-auto">
      <h3>Recent Tickets</h3>
      <table className="min-w-full">
        <thead>
          <tr>
            <th>Assignee</th>
            <th>Event Name</th>
            <th>Payment Status</th>
            <th>Booking Time</th>
            <th>Ticket ID</th>
          </tr>
        </thead>
        <tbody>
          {tickets.map((ticket) => (
            <tr key={ticket.id}>
              <td data-label="Assignee" className="capitalize">
                {ticket.assignee}
              </td>
              <td data-label="Subject">{ticket.subject}</td>
              <td data-label="Status">
                <span
                  className={`status ${ticket.status.toLowerCase() === "paid" ? "completed" : "processing"}`}
                >
                  {ticket.status}
                </span>
              </td>
              <td data-label="Last Update">{ticket.lastUpdate}</td>
              <td data-label="Ticket ID">{ticket.ticketId}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default RecentTicketsTable;
