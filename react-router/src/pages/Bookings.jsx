import React from "react";
import { useTickets } from "../context/TicketContext";
import { useUsers } from "../context/UserContext";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

export default function Bookings() {
  const { tickets, cancelBooking } = useTickets();
  const { users } = useUsers();
  const { currentUser } = useAuth();
  const navigate = useNavigate();

  // 🔗 Filter only booked tickets
  const bookedTickets = tickets.filter((t) => t.bookedBy !== null);

  // 🧠 Helper: get booked user's name
  const getUserName = (userId) => {
    const user = users.find((u) => u.id === userId);
    return user ? user.name : "Unknown User";
  };

  // 🚫 Cancel booking
  const handleCancel = (ticketId) => {
    if (window.confirm("Are you sure you want to cancel this booking?")) {
      cancelBooking(ticketId);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-blue-700">🎫 All Bookings</h1>
        <button
          onClick={() => navigate("/dashboard")}
          className="bg-gray-500 hover:bg-gray-600 text-white px-4 py-2 rounded-lg"
        >
          ← Back to Dashboard
        </button>
      </div>

      {/* Bookings Table */}
      <div className="bg-white shadow-md rounded-xl p-6">
        <h2 className="text-lg font-semibold text-gray-700 mb-4">
          Booked Flights Overview
        </h2>

        {bookedTickets.length > 0 ? (
          <div className="overflow-x-auto">
            <table className="w-full border-collapse">
              <thead>
                <tr className="bg-gray-200 text-gray-700 text-left">
                  <th className="p-3">#</th>
                  <th className="p-3">Flight No</th>
                  <th className="p-3">Destination</th>
                  <th className="p-3">Departure</th>
                  <th className="p-3">Gate</th>
                  <th className="p-3">Status</th>
                  <th className="p-3">Booked By</th>
                  <th className="p-3 text-center">Actions</th>
                </tr>
              </thead>
              <tbody>
                {bookedTickets.map((ticket, i) => (
                  <tr key={ticket.id} className="border-b hover:bg-gray-50">
                    <td className="p-3">{i + 1}</td>
                    <td className="p-3">{ticket.flightNumber}</td>
                    <td className="p-3">{ticket.destination}</td>
                    <td className="p-3">{ticket.departureTime}</td>
                    <td className="p-3">{ticket.gate}</td>
                    <td className="p-3">{ticket.status}</td>
                    <td className="p-3 text-blue-700 font-medium">
                      {getUserName(ticket.bookedBy)}
                    </td>
                    <td className="p-3 text-center">
                      {/* Only show cancel if current user is admin or same user */}
                      {(currentUser?.role === "admin" ||
                        currentUser?.id === ticket.bookedBy) && (
                        <button
                          onClick={() => handleCancel(ticket.id)}
                          className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded-lg"
                        >
                          Cancel
                        </button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <p className="text-gray-500">No bookings available yet.</p>
        )}
      </div>
    </div>
  );
}
