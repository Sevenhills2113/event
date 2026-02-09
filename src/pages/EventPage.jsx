import { useEffect, useState } from "react";
import api from "../api/api";

function EventPage() {
  const [venues, setVenues] = useState([]);
  const [event, setEvent] = useState({
    name: "",
    description: "",
    eventDate: "",
    price: "",
    venueId: ""
  });

  useEffect(() => {
    api.get("/venues").then(res => setVenues(res.data));
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    await api.post("/events", event);
    alert("🎉 Event created successfully");
  };

  return (
    <div className="container">
      <div className="row justify-content-center">
        <div className="col-md-6">

          {/* CARD */}
          <div className="card card-shadow p-4">
            <h4 className="mb-4 text-center text-success">
  🎉 Create Event
</h4>


            <form onSubmit={handleSubmit}>

              {/* EVENT NAME */}
              <div className="mb-3">
                <label className="form-label">Event Name</label>
                <input
                  type="text"
                  className="form-control"
                  placeholder="Enter event name"
                  value={event.name}
                  onChange={e =>
                    setEvent({ ...event, name: e.target.value })
                  }
                  required
                />
              </div>

              {/* DESCRIPTION */}
              <div className="mb-3">
                <label className="form-label">Description</label>
                <textarea
                  className="form-control"
                  rows="3"
                  placeholder="Enter event description"
                  value={event.description}
                  onChange={e =>
                    setEvent({ ...event, description: e.target.value })
                  }
                  required
                />
              </div>

              {/* DATE */}
              <div className="mb-3">
                <label className="form-label">Event Date</label>
                <input
                  type="date"
                  className="form-control"
                  value={event.eventDate}
                  onChange={e =>
                    setEvent({ ...event, eventDate: e.target.value })
                  }
                  required
                />
              </div>

              {/* PRICE */}
              <div className="mb-3">
                <label className="form-label">Price (₹)</label>
                <input
                  type="number"
                  className="form-control"
                  placeholder="Enter price"
                  min="0"
                  value={event.price}
                  onChange={e =>
                    setEvent({ ...event, price: e.target.value })
                  }
                  required
                />
              </div>

              {/* VENUE DROPDOWN */}
              <div className="mb-4">
                <label className="form-label">Venue</label>
                <select
                  className="form-select"
                  value={event.venueId}
                  onChange={e =>
                    setEvent({ ...event, venueId: e.target.value })
                  }
                  required
                >
                  <option value="">Select venue</option>
                  {venues.map(v => (
                    <option key={v.id} value={v.id}>
                      {v.name} ({v.location})
                    </option>
                  ))}
                </select>
              </div>

              {/* SUBMIT BUTTON */}
              <button
                type="submit"
                className="btn btn-success w-100"
              >
                Create Event
              </button>

            </form>
          </div>

        </div>
      </div>
    </div>
  );
}

export default EventPage;
