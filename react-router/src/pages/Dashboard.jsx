import React from "react";
import { useAuth } from "../context/AuthContext";
import { useUsers } from "../context/UserContext";
import { useTickets } from "../context/TicketContext";
import { useNavigate } from "react-router-dom";

export default function Dashboard() {
  const { currentUser, logout } = useAuth();
  const { users } = useUsers();
  const { tickets, getBookedTickets, getAvailableTickets } = useTickets();
  const navigate = useNavigate();

  const bookedTickets = getBookedTickets();
  const myFlights = tickets.filter((t) => t.bookedBy === currentUser?.id);

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      {/* Navbar */}
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-blue-700">✈️ Airport Dashboard</h1>
        <div>
          <span className="mr-4 text-gray-600">
            Welcome, <strong>{currentUser?.name || "Guest"}</strong>
          </span>
          <button
            onClick={() => {
              logout();
              navigate("/login");
            }}
            className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg"
          >
            Logout
          </button>
        </div>
      </div>

      {/* Overview Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-8">
        <div className="bg-white shadow rounded-2xl p-6 text-center">
          <h2 className="text-xl font-semibold text-gray-700">👤 Total Users</h2>
          <p className="text-3xl font-bold text-blue-600 mt-2">{users.length}</p>
        </div>

        <div className="bg-white shadow rounded-2xl p-6 text-center">
          <h2 className="text-xl font-semibold text-gray-700">✈️ Total Flights</h2>
          <p className="text-3xl font-bold text-green-600 mt-2">{tickets.length}</p>
        </div>

        <div className="bg-white shadow rounded-2xl p-6 text-center">
          <h2 className="text-xl font-semibold text-gray-700">🎫 Booked Flights</h2>
          <p className="text-3xl font-bold text-yellow-600 mt-2">
            {bookedTickets.length}
          </p>
        </div>
      </div>

      {/* My Flights Section */}
      <div className="bg-white shadow rounded-2xl p-6">
        <h2 className="text-xl font-semibold mb-4 text-gray-800">
          🪪 My Booked Flights
        </h2>

        {myFlights.length > 0 ? (
          <table className="w-full border-collapse">
            <thead>
              <tr className="bg-gray-200 text-gray-700 text-left">
                <th className="p-3">Flight No</th>
                <th className="p-3">Destination</th>
                <th className="p-3">Departure</th>
                <th className="p-3">Gate</th>
                <th className="p-3">Status</th>
              </tr>
            </thead>
            <tbody>
              {myFlights.map((f) => (
                <tr key={f.id} className="border-b hover:bg-gray-50">
                  <td className="p-3">{f.flightNumber}</td>
                  <td className="p-3">{f.destination}</td>
                  <td className="p-3">{f.departureTime}</td>
                  <td className="p-3">{f.gate}</td>
                  <td className="p-3">{f.status}</td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          <p className="text-gray-500">No flights booked yet.</p>
        )}
      </div>

      {/* Navigation Buttons */}
      <div className="mt-8 flex flex-wrap gap-4 justify-center">
        <button
          onClick={() => navigate("/users")}
          className="bg-blue-500 hover:bg-blue-600 text-white px-5 py-3 rounded-xl shadow-md"
        >
          Manage Users
        </button>

        <button
          onClick={() => navigate("/tickets")}
          className="bg-green-500 hover:bg-green-600 text-white px-5 py-3 rounded-xl shadow-md"
        >
          Manage Flights
        </button>

        <button
          onClick={() => navigate("/bookings")}
          className="bg-yellow-500 hover:bg-yellow-600 text-white px-5 py-3 rounded-xl shadow-md"
        >
          View Bookings
        </button>
      </div>
    </div>
  );
}
