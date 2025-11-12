import React, { useState } from "react";
import { useTickets } from "../context/TicketContext";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

export default function Tickets() {
  const { tickets, addTicket, updateTicket, deleteTicket, bookTicket, cancelBooking } = useTickets();
  const { currentUser } = useAuth();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    flightNumber: "",
    destination: "",
    departureTime: "",
    gate: "",
    status: "On Time",
  });

  const [editingId, setEditingId] = useState(null);
  const [error, setError] = useState("");

  // 🧠 Handle input changes
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  // ✅ Add or update flight
  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.flightNumber || !formData.destination || !formData.departureTime || !formData.gate) {
      setError("All fields are required.");
      return;
    }

    if (editingId) {
      updateTicket(editingId, formData);
      setEditingId(null);
    } else {
      addTicket(formData);
    }

    setFormData({
      flightNumber: "",
      destination: "",
      departureTime: "",
      gate: "",
      status: "On Time",
    });
    setError("");
  };

  // 📝 Edit a flight
  const handleEdit = (ticket) => {
    setFormData({
      flightNumber: ticket.flightNumber,
      destination: ticket.destination,
      departureTime: ticket.departureTime,
      gate: ticket.gate,
      status: ticket.status,
    });
    setEditingId(ticket.id);
  };

  // 🗑️ Delete a flight
  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this flight?")) {
      deleteTicket(id);
    }
  };

  // 🎫 Book or Cancel flight
  const handleBooking = (ticket) => {
    if (!currentUser) {
      alert("Please login to book a flight.");
      return;
    }

    if (ticket.bookedBy === currentUser.id) {
      cancelBooking(ticket.id);
    } else if (ticket.bookedBy) {
      alert("This flight is already booked by another user!");
    } else {
      bookTicket(ticket.id, currentUser.id);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-blue-700">✈️ Manage Flights</h1>
        <button
          onClick={() => navigate("/dashboard")}
          className="bg-gray-500 hover:bg-gray-600 text-white px-4 py-2 rounded-lg"
        >
          ← Back to Dashboard
        </button>
      </div>

      {/* Add/Edit Flight Form */}
      <div className="bg-white shadow-md rounded-xl p-6 mb-8 max-w-xl mx-auto">
        <h2 className="text-lg font-semibold text-gray-700 mb-4">
          {editingId ? "Edit Flight" : "Add New Flight"}
        </h2>

        {error && <p className="text-red-500 mb-3 text-sm font-medium">{error}</p>}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-600 mb-1">Flight Number</label>
            <input
              type="text"
              name="flightNumber"
              value={formData.flightNumber}
              onChange={handleChange}
              className="w-full border rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500"
              placeholder="e.g. PK-301"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-600 mb-1">Destination</label>
            <input
              type="text"
              name="destination"
              value={formData.destination}
              onChange={handleChange}
              className="w-full border rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500"
              placeholder="e.g. Karachi"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-600 mb-1">Departure Time</label>
            <input
              type="text"
              name="departureTime"
              value={formData.departureTime}
              onChange={handleChange}
              className="w-full border rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500"
              placeholder="e.g. 10:30 AM"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-600 mb-1">Gate</label>
            <input
              type="text"
              name="gate"
              value={formData.gate}
              onChange={handleChange}
              className="w-full border rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500"
              placeholder="e.g. A2"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-600 mb-1">Status</label>
            <select
              name="status"
              value={formData.status}
              onChange={handleChange}
              className="w-full border rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500"
            >
              <option>On Time</option>
              <option>Delayed</option>
              <option>Cancelled</option>
            </select>
          </div>

          <button
            type="submit"
            className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-lg font-semibold mt-4"
          >
            {editingId ? "Update Flight" : "Add Flight"}
          </button>
        </form>
      </div>

      {/* Flights Table */}
      <div className="bg-white shadow-md rounded-xl p-6">
        <h2 className="text-lg font-semibold text-gray-700 mb-4">Available Flights</h2>

        {tickets.length > 0 ? (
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
                {tickets.map((ticket, i) => (
                  <tr key={ticket.id} className="border-b hover:bg-gray-50">
                    <td className="p-3">{i + 1}</td>
                    <td className="p-3">{ticket.flightNumber}</td>
                    <td className="p-3">{ticket.destination}</td>
                    <td className="p-3">{ticket.departureTime}</td>
                    <td className="p-3">{ticket.gate}</td>
                    <td className="p-3">{ticket.status}</td>
                    <td className="p-3 text-gray-600">
                      {ticket.bookedBy
                        ? ticket.bookedBy === currentUser?.id
                          ? "You"
                          : `User ID: ${ticket.bookedBy}`
                        : "Available"}
                    </td>
                    <td className="p-3 flex flex-wrap justify-center gap-2">
                      <button
                        onClick={() => handleEdit(ticket)}
                        className="bg-yellow-500 hover:bg-yellow-600 text-white px-3 py-1 rounded-lg"
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => handleDelete(ticket.id)}
                        className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded-lg"
                      >
                        Delete
                      </button>
                      <button
                        onClick={() => handleBooking(ticket)}
                        className={`${
                          ticket.bookedBy === currentUser?.id
                            ? "bg-gray-500 hover:bg-gray-600"
                            : "bg-green-500 hover:bg-green-600"
                        } text-white px-3 py-1 rounded-lg`}
                      >
                        {ticket.bookedBy === currentUser?.id
                          ? "Cancel"
                          : "Book"}
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <p className="text-gray-500">No flights added yet.</p>
        )}
      </div>
    </div>
  );
}
