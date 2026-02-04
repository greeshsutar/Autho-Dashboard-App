import { useState } from "react";
import { signup } from "../api";
import { useNavigate } from "react-router-dom";

export default function Signup() {
  const [form, setForm] = useState({ username: "", email: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const submit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    const res = await signup(form);
    setLoading(false);

    if (res?.token) {
      localStorage.setItem("token", res.token);
      navigate("/dashboard");
    } else {
      setError(res?.message || "Signup failed");
    }
  };

  return (
    <div className="card">
      <h2>Signup</h2>
      <form onSubmit={submit}>
        <input
          placeholder="Username"
          onChange={(e) => setForm({ ...form, username: e.target.value })}
        />
        <input
          placeholder="Email"
          onChange={(e) => setForm({ ...form, email: e.target.value })}
        />
        <input
          type="password"
          placeholder="Password"
          onChange={(e) => setForm({ ...form, password: e.target.value })}
        />
        <button disabled={loading}>
          {loading ? "Loading..." : "Signup"}
        </button>
      </form>
      {error && <p className="error">{error}</p>}
    </div>
  );
}
