import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/api";

function Register() {
  const [data, setData] = useState({
    name: "",
    email: "",
    password: ""
  });

  const navigate = useNavigate();

  const register = async () => {
    await api.post("/auth/register", data);
    navigate("/login");
  };

  return (
    <div className="container mt-5 col-md-4">
      <div className="card p-4 card-shadow">
        <h3 className="mb-3 text-center">Register</h3>

        <input
          className="form-control mb-3"
          placeholder="Name"
          onChange={e => setData({ ...data, name: e.target.value })}
        />

        <input
          className="form-control mb-3"
          placeholder="Email"
          onChange={e => setData({ ...data, email: e.target.value })}
        />

        <input
          type="password"
          className="form-control mb-3"
          placeholder="Password"
          onChange={e => setData({ ...data, password: e.target.value })}
        />

        <button className="btn btn-success w-100" onClick={register}>
          Register
        </button>
      </div>
    </div>
  );
}

export default Register;
