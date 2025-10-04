import { useState } from "react";
import axios from "axios";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

export default function EditProfile() {
  const [passwordForm, setPasswordForm] = useState({
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
  });

  const handlePasswordChange = (e) => {
    const { name, value } = e.target;
    setPasswordForm((prev) => ({ ...prev, [name]: value }));
  };

  const handlePasswordSubmit = async (e) => {
    e.preventDefault();
    const { currentPassword, newPassword, confirmPassword } = passwordForm;

    if (newPassword !== confirmPassword) {
      toast.error("New passwords do not match!");
      return;
    }

    try {
      const token = localStorage.getItem("token");
      await axios.put(
        "https://blogweb-backend-3.onrender.com/api/auth/change-password",
        { currentPassword, newPassword },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      toast.success("Password changed successfully!");
      setPasswordForm({ currentPassword: "", newPassword: "", confirmPassword: "" });
    } catch (err) {
      toast.error(err.response?.data?.message || "Error changing password");
    }
  };

  return (
    <div className="container my-5 d-flex justify-content-center align-items-center">
      <ToastContainer position="top-right" autoClose={3000} />
      <div
        className="card shadow p-4 w-100"
        style={{
          maxWidth: "500px",
          backgroundColor: "rgba(255, 255, 255, 0.9)",
          borderRadius: "12px",
        }}
      >
        <h3 className="text-center mb-4 fw-bold" style={{ color: "#007bff" }}>
          Edit Profile
        </h3>

        <h5 className="text-center mb-3">Change Password</h5>
        <form onSubmit={handlePasswordSubmit}>
          <div className="mb-3">
            <label className="form-label fw-semibold">Current Password</label>
            <input
              type="password"
              name="currentPassword"
              value={passwordForm.currentPassword}
              onChange={handlePasswordChange}
              className="form-control"
              required
            />
          </div>

          <div className="mb-3">
            <label className="form-label fw-semibold">New Password</label>
            <input
              type="password"
              name="newPassword"
              value={passwordForm.newPassword}
              onChange={handlePasswordChange}
              className="form-control"
              required
              minLength={6}
            />
          </div>

          <div className="mb-3">
            <label className="form-label fw-semibold">Confirm New Password</label>
            <input
              type="password"
              name="confirmPassword"
              value={passwordForm.confirmPassword}
              onChange={handlePasswordChange}
              className="form-control"
              required
              minLength={6}
            />
          </div>

          <div className="d-grid">
            <button type="submit" className="btn btn-primary btn-block">
              Update Password
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
