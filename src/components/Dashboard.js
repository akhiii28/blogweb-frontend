import { useContext, useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "./AuthContext";

export default function Dashboard() {
  const [posts, setPosts] = useState([]);
  const [search, setSearch] = useState("");
  const [wordFilter, setWordFilter] = useState("");
  const navigate = useNavigate();
  const { user } = useContext(AuthContext);

  useEffect(() => {
    axios
      .get("https://blogweb-backend-3.onrender.com/api/posts")
      .then((res) => {
        const sorted = res.data.sort(
          (a, b) => new Date(b.createdAt) - new Date(a.createdAt)
        );
        setPosts(sorted);
      })
      .catch((err) => console.log(err));
  }, []);

  const goToPost = (postId) => {
    navigate(`/post/${postId}`);
  };

  const filteredPosts = posts.filter((post) => {
    const term = search.toLowerCase();
    const matchesSearch =
      post.title.toLowerCase().includes(term) ||
      post.content.toLowerCase().includes(term) ||
      post.author?.username.toLowerCase().includes(term);

    if (!matchesSearch) return false;

    if (!wordFilter) return true;

    const wordCount = post.content.split(/\s+/).length;
    const operator = wordFilter.slice(0, 2);
    const number = parseInt(wordFilter.slice(2));

    return operator === "lt" ? wordCount < number : wordCount > number;
  });

  return (
    <div className="container-fluid dashboard-container px-0">
      <div className="row gx-0">
        <div className="col-12 col-lg-9 dashboard-posts px-3">
          <div className="my-4">
            <h3 className="text-monospace">All Blogs</h3>
            <div className="row g-2 mb-3">
              <div className="col-12 col-md-8">
                <input
                  type="text"
                  placeholder="Search posts by title or author's username..."
                  className="form-control"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                />
              </div>
              <div className="col-12 col-md-4">
                <select
                  className="form-select"
                  value={wordFilter}
                  onChange={(e) => setWordFilter(e.target.value)}
                >
                  <option value="">All lengths</option>
                  <option value="lt50">&lt; 50 words</option>
                  <option value="lt500">&lt; 500 words</option>
                  <option value="gt500">&gt; 500 words</option>
                </select>
              </div>
            </div>
          </div>
          {filteredPosts.length === 0 && <p className="px-3">No posts found!</p>}
          {filteredPosts.map((post) => (
            <div
              key={post._id}
              className="card m-3 a"
              onClick={() => goToPost(post._id)}
              style={{ cursor: "pointer" }}
            >
              <div className="card-body">
                <h3 className="card-title">{post.title}</h3>
                <p
                  className="card-text pt-3 text-truncate"
                  style={{
                    display: "-webkit-box",
                    WebkitLineClamp: 2,
                    WebkitBoxOrient: "vertical",
                    overflow: "hidden",
                    textOverflow: "ellipsis",
                  }}
                >
                  {post.content}
                </p>
                <div className="row">
                  <div className="btn col-4 col-md-2 text-start">View More →</div>
                  <small className="col-8 col-md-10 text-end text-muted">
                    By {post.author?.username || "Unknown"} on{" "}
                    {new Date(post.createdAt).toLocaleString()}
                  </small>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="col-12 col-lg-3 dashboard-sidebar d-flex flex-column align-items-center p-3 text-light">
          {user ? (
            <>
              <div className="text-center mt-4">
                <h3>Welcome {user.username}!</h3>
                <p>{user.email}</p>
              </div>
              <div className="w-100 mt-3">
                <button
                  className="btn btn-primary w-100"
                  onClick={() => navigate("user-profile")}
                >
                  Edit Profile
                </button>
              </div>
              <div className="w-100 mt-3">
                <button
                  className="btn btn-primary w-100"
                  onClick={() => navigate("/user-blogs")}
                >
                  Your blogs
                </button>
              </div>
            </>
          ) : (
            <div className="card shadow text-center mt-5 w-100">
              <div className="card-body">
                <p className="mb-3">Log in to access your profile and create posts.</p>
                <button
                  className="btn btn-primary w-100 my-2"
                  onClick={() => navigate("/login")}
                >
                  Go to Login
                </button>
                <button
                  className="btn btn-primary w-100 mt-2"
                  onClick={() => navigate("/register")}
                >
                  Register
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
