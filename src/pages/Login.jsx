import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/api";

function Login({ setUser }) {
  const [data, setData] = useState({ email: "", password: "" });
  const navigate = useNavigate();

  const login = async () => {
    const res = await api.post("/auth/login", data);

    // ✅ Persist
    localStorage.setItem("user", JSON.stringify(res.data));

    // ✅ UPDATE REACT STATE (CRITICAL)
    setUser(res.data);

    // ✅ Redirect
    navigate("/user", { replace: true });
  };

  return (
    <div className="container mt-5 col-md-4">
      <div className="card p-4 card-shadow">
        <h3 className="text-center mb-3">Login</h3>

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

        <button className="btn btn-primary w-100" onClick={login}>
          Login
        </button>
      </div>
    </div>
  );
}

export default Login;
