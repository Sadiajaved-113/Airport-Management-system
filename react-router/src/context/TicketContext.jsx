import { createContext, useContext, useState, useEffect } from "react";

const TicketContext = createContext();

export const TicketProvider = ({ children }) => {
  const [tickets, setTickets] = useState([]);

  // 🧠 Load saved tickets from localStorage on app start
  useEffect(() => {
    const storedTickets = JSON.parse(localStorage.getItem("tickets"));
    if (storedTickets) setTickets(storedTickets);
  }, []);

  // 💾 Save tickets to localStorage when changed
  useEffect(() => {
    localStorage.setItem("tickets", JSON.stringify(tickets));
  }, [tickets]);

  // ✅ CREATE a new flight ticket
  const addTicket = (ticketData) => {
    const newTicket = {
      id: Date.now(),
      flightNumber: ticketData.flightNumber,
      destination: ticketData.destination,
      departureTime: ticketData.departureTime,
      gate: ticketData.gate,
      status: ticketData.status || "On Time",
      bookedBy: null, // initially not booked
    };
    setTickets((prev) => [...prev, newTicket]);
  };

  // ✏️ UPDATE flight info
  const updateTicket = (id, updatedData) => {
    setTickets((prev) =>
      prev.map((t) => (t.id === id ? { ...t, ...updatedData } : t))
    );
  };

  // ❌ DELETE a flight
  const deleteTicket = (id) => {
    if (window.confirm("Are you sure you want to delete this flight?")) {
      setTickets((prev) => prev.filter((t) => t.id !== id));
    }
  };

  // 🎫 BOOK a ticket (link user → ticket)
  const bookTicket = (ticketId, userId) => {
    setTickets((prev) =>
      prev.map((t) =>
        t.id === ticketId ? { ...t, bookedBy: userId } : t
      )
    );
  };

  // 🚫 CANCEL booking
  const cancelBooking = (ticketId) => {
    setTickets((prev) =>
      prev.map((t) =>
        t.id === ticketId ? { ...t, bookedBy: null } : t
      )
    );
  };

  // 🔍 READ single ticket
  const getTicketById = (id) => {
    return tickets.find((t) => t.id === id);
  };

  // 📋 Get all booked tickets
  const getBookedTickets = () => {
    return tickets.filter((t) => t.bookedBy !== null);
  };

  // 📋 Get all available tickets
  const getAvailableTickets = () => {
    return tickets.filter((t) => !t.bookedBy);
  };

  return (
    <TicketContext.Provider
      value={{
        tickets,
        addTicket,
        updateTicket,
        deleteTicket,
        bookTicket,
        cancelBooking,
        getTicketById,
        getBookedTickets,
        getAvailableTickets,
      }}
    >
      {children}
    </TicketContext.Provider>
  );
};

// Custom hook for easy use
export const useTickets = () => useContext(TicketContext);
