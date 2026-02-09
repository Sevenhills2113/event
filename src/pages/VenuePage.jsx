import { useState } from "react";
import api from "../api/api";

function VenuePage() {
  const [venue, setVenue] = useState({
    name: "",
    location: "",
    capacity: ""
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    await api.post("/venues", venue);
    alert("📍 Venue created successfully");
  };

  return (
    <div className="container">
      <div className="row justify-content-center">
        <div className="col-md-6">

          {/* CARD */}
          <div className="card card-shadow p-4">
            <h4 className="mb-4 text-center text-primary">
  📍 Create Venue
</h4>

            <form onSubmit={handleSubmit}>

              {/* VENUE NAME */}
              <div className="mb-3">
                <label className="form-label">Venue Name</label>
                <input
                  type="text"
                  className="form-control"
                  placeholder="Enter venue name"
                  value={venue.name}
                  onChange={e =>
                    setVenue({ ...venue, name: e.target.value })
                  }
                  required
                />
              </div>

              {/* LOCATION */}
              <div className="mb-3">
                <label className="form-label">Location</label>
                <input
                  type="text"
                  className="form-control"
                  placeholder="Enter location"
                  value={venue.location}
                  onChange={e =>
                    setVenue({ ...venue, location: e.target.value })
                  }
                  required
                />
              </div>

              {/* CAPACITY */}
              <div className="mb-4">
                <label className="form-label">Capacity</label>
                <input
                  type="number"
                  className="form-control"
                  placeholder="Enter capacity"
                  min="1"
                  value={venue.capacity}
                  onChange={e =>
                    setVenue({ ...venue, capacity: e.target.value })
                  }
                  required
                />
              </div>

              {/* SUBMIT */}
              <button
                type="submit"
                className="btn btn-success w-100"
              >
                Create Venue
              </button>

            </form>
          </div>

        </div>
      </div>
    </div>
  );
}

export default VenuePage;
