import { useEffect, useState } from "react";
import api from "../api/api";

function BookingPage() {
  const [events, setEvents] = useState([]);
  const [users, setUsers] = useState([]);

  const [booking, setBooking] = useState({
    eventId: "",
    userId: "",
    userName: "",
    seatsBooked: ""
  });

  useEffect(() => {
    api.get("/events").then(res => setEvents(res.data));
    api.get("/users").then(res => setUsers(res.data));
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    await api.post("/bookings", booking);
    alert("🎉 Booking successful");
  };

  return (
    <div className="container">
      <div className="row justify-content-center">
        <div className="col-md-6">

          {/* CARD */}
          <div className="card card-shadow p-4">
            <h4 className="mb-4 text-center text-info">
  🎟 Book Event
</h4>


            <form onSubmit={handleSubmit}>

              {/* USER DROPDOWN */}
              <div className="mb-3">
                <label className="form-label">
                  Select User
                </label>
                <select
                  className="form-select"
                  value={booking.userId}
                  onChange={e => {
                    const user = users.find(
                      u => u.id == e.target.value
                    );
                    setBooking({
                      ...booking,
                      userId: user.id,
                      userName: user.name
                    });
                  }}
                  required
                >
                  <option value="">Choose user</option>
                  {users.map(u => (
                    <option key={u.id} value={u.id}>
                      {u.name} ({u.email})
                    </option>
                  ))}
                </select>
              </div>

              {/* EVENT DROPDOWN */}
              <div className="mb-3">
                <label className="form-label">
                  Select Event
                </label>
                <select
                  className="form-select"
                  value={booking.eventId}
                  onChange={e =>
                    setBooking({
                      ...booking,
                      eventId: e.target.value
                    })
                  }
                  required
                >
                  <option value="">Choose event</option>
                  {events.map(ev => (
                    <option key={ev.id} value={ev.id}>
                      {ev.name} – ₹{ev.price}
                    </option>
                  ))}
                </select>
              </div>

              {/* SEATS */}
              <div className="mb-4">
                <label className="form-label">
                  Seats
                </label>
                <input
                  type="number"
                  className="form-control"
                  placeholder="Enter number of seats"
                  min="1"
                  value={booking.seatsBooked}
                  onChange={e =>
                    setBooking({
                      ...booking,
                      seatsBooked: e.target.value
                    })
                  }
                  required
                />
              </div>

              {/* SUBMIT */}
              <button
                type="submit"
                className="btn btn-primary w-100"
              >
                Confirm Booking
              </button>

            </form>
          </div>

        </div>
      </div>
    </div>
  );
}

export default BookingPage;
