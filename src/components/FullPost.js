import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";

export default function FullPost() {
  const { id } = useParams();  
  const [post, setPost] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    axios.get(`https://blogweb-backend-3.onrender.com/api/posts/${id}`)
      .then(res => {setPost(res.data);
        console.log(res.data);
      })
      .catch(err => {
        console.error(err);
        alert("Post not found.");
        navigate("/"); 
      });
  }, [id, navigate]);

  if (!post) return <p>Loading...</p>;

  return (
    <div className="container mt-4">
      <button 
        className="btn btn-secondary mb-3"
        onClick={() => navigate(-1)} 
      >
        ← Back
      </button>
<div className="row">
    <div className="col-7">
      <h1>{post.title}</h1>
      <p>
        <small>
          By {post.author.username} on {new Date(post.createdAt).toLocaleString()}
        </small>
      </p>
      <hr />
      <p className="blog-content">{post.content}</p>
      </div>
    </div>
    </div>
  );
}
