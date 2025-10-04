import { useContext, useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "./AuthContext";
import { toast } from "react-toastify";

export default function UserBlogs() {
  const [posts, setPosts] = useState([]);
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();

  useEffect(() => {
    if (!user) return;

    const token = localStorage.getItem("token");

    axios
      .get("https://blogweb-backend-3.onrender.com/api/posts/my/posts", {
        headers: { Authorization: `Bearer ${token}` },
      })
      .then((res) => setPosts(res.data))
      .catch((err) => console.error(err));
  }, [user]);

  const handleDelete = async (postId) => {
    if (!window.confirm("Are you sure you want to delete this blog?")) return;

    try {
      const token = localStorage.getItem("token");
      await axios.delete(`https://blogweb-backend-3.onrender.com/api/posts/${postId}`, {
        headers: { Authorization: `Bearer ${token}` },
      });

      setPosts(posts.filter((post) => post._id !== postId));
      toast.success("Blog deleted successfully!");
    } catch (err) {
      console.error(err);
      toast.error(err.response?.data?.message || "Failed to delete blog");
    }
  };

  if (!user) {
    return (
      <div className="text-center mt-5">
        <p>Please log in to see your blogs.</p>
        <button className="btn btn-primary" onClick={() => navigate("/login")}>
          Go to Login
        </button>
      </div>
    );
  }

  return (
    <div className="container mt-3">
      <h1 className="mb-4">Your Blogs</h1>

      {posts.length === 0 && (
        <p className="text-muted">You haven't created any blogs yet.</p>
      )}

      {posts.map((post) => (
        <div
          key={post._id}
          className="card mb-3 shadow-sm"
        >
          <div className="card-body">
            <h5 className="card-title">{post.title}</h5>
            <p
              style={{
                display: "-webkit-box",
                WebkitLineClamp: 2,
                WebkitBoxOrient: "vertical",
                overflow: "hidden",
                textOverflow: "ellipsis",
              }}
              className="card-text pt-2"
            >
              {post.content}
            </p>
            <small className="text-muted">
              Created on {new Date(post.createdAt).toLocaleString()}
            </small>

            <div className="mt-2 text-end">
              <button
                className="btn btn-sm btn-danger"
                onClick={() => handleDelete(post._id)}
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
