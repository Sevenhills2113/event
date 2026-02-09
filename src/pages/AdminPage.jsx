import { useEffect, useState } from "react";
import api from "../api/api";

function AdminPage() {
  const [stats, setStats] = useState({
    totalUsers: 0,
    totalEvents: 0,
    totalBookings: 0
  });

  useEffect(() => {
    api.get("/admin/dashboard")
      .then(res => setStats(res.data))
      .catch(console.error);
  }, []);

  return (
    <div className="container page-container">
      <h3 className="mb-4">👑 Admin Dashboard</h3>

      <div className="row">

        <div className="col-md-4">
          <div className="card card-shadow p-4 text-center">
            <h5>👥 Users</h5>
            <h2>{stats.totalUsers}</h2>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card card-shadow p-4 text-center">
            <h5>🎉 Events</h5>
            <h2>{stats.totalEvents}</h2>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card card-shadow p-4 text-center">
            <h5>🎟 Bookings</h5>
            <h2>{stats.totalBookings}</h2>
          </div>
        </div>

      </div>
    </div>
  );
}

export default AdminPage;
