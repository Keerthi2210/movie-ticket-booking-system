import api from "./api";

export async function createBooking(userId, showId, tickets) {
  const response = await api.post("/bookings", null, {
    params: { userId, showId, tickets },
  });
  return response.data;
}

export async function getUserBookings(userId) {
  const response = await api.get("/bookings", { params: { userId } });
  return response.data;
}
