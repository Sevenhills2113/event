import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { useEffect, useState } from "react";

import Layout from "./components/Layout";
import ProtectedRoute from "./components/ProtectedRoute";

import Login from "./pages/Login";
import Register from "./pages/Register";
import UserPage from "./pages/UserPage";
import VenuePage from "./pages/VenuePage";
import EventPage from "./pages/EventPage";
import BookingPage from "./pages/BookingPage";
import BookingHistory from "./pages/BookingHistory";

function App() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
  }, []);

  return (
    <BrowserRouter>
      <Routes>

        {/* PUBLIC */}
        <Route path="/login" element={<Login setUser={setUser} />} />
        <Route path="/register" element={<Register />} />

        {/* USER HOME */}
        <Route
          path="/user"
          element={
            <ProtectedRoute user={user}>
              <Layout user={user} setUser={setUser}>
                <UserPage />
              </Layout>
            </ProtectedRoute>
          }
        />

        {/* VENUES */}
        <Route
          path="/venues"
          element={
            <ProtectedRoute user={user}>
              <Layout user={user} setUser={setUser}>
                <VenuePage />
              </Layout>
            </ProtectedRoute>
          }
        />

        {/* EVENTS */}
        <Route
          path="/events"
          element={
            <ProtectedRoute user={user}>
              <Layout user={user} setUser={setUser}>
                <EventPage />
              </Layout>
            </ProtectedRoute>
          }
        />

        {/* BOOKING */}
        <Route
          path="/book"
          element={
            <ProtectedRoute user={user}>
              <Layout user={user} setUser={setUser}>
                <BookingPage />
              </Layout>
            </ProtectedRoute>
          }
        />

        {/* BOOKING HISTORY */}
        <Route
          path="/history/:userId"
          element={
            <ProtectedRoute user={user}>
              <Layout user={user} setUser={setUser}>
                <BookingHistory />
              </Layout>
            </ProtectedRoute>
          }
        />

        {/* ROOT */}
        <Route
          path="/"
          element={<Navigate to={user ? "/user" : "/login"} replace />}
        />

      </Routes>
    </BrowserRouter>
  );
}

export default App;
