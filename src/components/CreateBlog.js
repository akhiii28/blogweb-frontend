import { useState, useContext, useEffect } from "react";
import axios from "axios";
import { AuthContext } from "./AuthContext";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

export default function CreateBlog() {
  const { user } = useContext(AuthContext);
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    if (!user) {
      toast.error("Not logged in! Please log in to continue");
      navigate("/login");
    }
  }, [user, navigate]);

  const handleCreate = async (e) => {
    e.preventDefault();
    try {
      const token = localStorage.getItem("token");
      await axios.post(
        "https://blogweb-backend-3.onrender.com/api/posts/create",
        { title, content },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      toast.success("Post created!");
      navigate("/");
    } catch (err) {
      console.error(err);
      toast.error("Error creating post. Please try again.");
    }
  };

  return (
    <div className="container my-5">
      <div className="row justify-content-center">
        <div className="col-12 col-md-10 col-lg-8">
          <div className="card shadow p-4">
            <h2 className="mb-4 text-center fw-bold" style={{ color: "rgba(0, 187, 255, 1)" }}>
              Create New Post
            </h2>
            <form onSubmit={handleCreate}>
              <div className="mb-3">
                <label htmlFor="title" className="form-label fw-semibold">
                  Title
                </label>
                <input
                  type="text"
                  id="title"
                  className="form-control"
                  placeholder="Enter post title"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  required
                />
              </div>

              <div className="mb-3">
                <label htmlFor="content" className="form-label fw-semibold">
                  Content
                </label>
                <textarea
                  id="content"
                  className="form-control"
                  rows="8"
                  placeholder="Write your post content here..."
                  value={content}
                  onChange={(e) => setContent(e.target.value)}
                  required
                />
              </div>

              <div className="d-grid">
                <button type="submit" className="btn btn-primary">
                  Publish
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
