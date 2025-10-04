import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

export default function Register() {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleRegister = async (e) => {
    e.preventDefault();
    try {
      await axios.post("https://blogweb-backend-3.onrender.com/api/auth/register", { username, email, password });
      toast.success("Registered successfully! Please login now.");
      navigate("/login");
    } catch (err) {
      if (err.response && err.response.status === 400) {
        toast.error(err.response?.data?.message || "Invalid details");
      } else {
        toast.error("Server error during registration. Please try again later.");
        console.error("Registration error:", err);
      }
    }
  };

  return (
    <div className="d-flex justify-content-center align-items-center mt-5 b">
      <div
        className="card shadow p-4 rounded col-12 col-sm-8 col-md-6 col-lg-5 m-3 text-dark"
        style={{ backgroundColor: "rgba(255,255,255,0.5)" }}
      >
        <h2 className="mb-3 fw-bolder text-center" style={{ color: "rgba(0, 187, 255, 1)" }}>
          Register
        </h2>

        <form onSubmit={handleRegister}>
          <div className="mb-3 text-start">
            <label className="form-label">
              <strong>Username:</strong>
            </label>
            <input
              type="text"
              placeholder="Enter your username"
              className="form-control"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
            />
          </div>
          <div className="mb-3 text-start">
            <label className="form-label">
              <strong>Email:</strong>
            </label>
            <input
              type="email"
              placeholder="Enter your email"
              className="form-control"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>
          <div className="mb-3 text-start">
            <label className="form-label">
              <strong>Password:</strong>
            </label>
            <input
              type="password"
              placeholder="Enter your password"
              className="form-control"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>
          <div className="d-flex justify-content-between align-items-center mt-4">
            <button type="submit" className="btn btn-primary">
              Register
            </button>
            <small>
              Already have an account?{" "}
              <a className="text-decoration-none text-primary" href="/login">
                Login
              </a>
            </small>
          </div>
        </form>
      </div>
    </div>
  );
}
