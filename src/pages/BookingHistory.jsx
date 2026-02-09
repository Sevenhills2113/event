
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import api from "../api/api";

function BookingHistory() {
  const { userId } = useParams();
  const [bookings, setBookings] = useState([]);

  const load = async () => {
    const res = await api.get(`/bookings/user/${userId}`);
    setBookings(res.data);
  };

  const cancelBooking = async (id) => {
    await api.delete(`/bookings/${id}`);
    load();
  };

  useEffect(() => {
    load();
  }, []);

  return (
    <div>
      <h2 style={{ marginBottom: "16px" }}>Booking History</h2>


      {bookings.map(b => (
        <div key={b.id}>
          <p>
            Event: {b.eventId} | Seats: {b.seatsBooked} | Status: {b.status}
          </p>

          {b.status === "CONFIRMED" && (
            <button onClick={() => cancelBooking(b.id)}>
              Cancel
            </button>
          )}
        </div>
      ))}
    </div>
  );
}

export default BookingHistory;
