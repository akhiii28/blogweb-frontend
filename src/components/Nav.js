import { Link } from "react-router-dom";
import LogoutButton from "./LogoutButton";
import { AuthContext } from "./AuthContext";
import { useContext } from "react";

export default function Nav() {
  const { user } = useContext(AuthContext);

  return (
    <nav className="navbar navbar-expand bg-light shadow-sm px-3 b">
      <div className="container-fluid d-flex flex-wrap justify-content-between align-items-center">

        <div className="navbar-brand fw-bold">BLOGICTED</div>

        <div className="d-flex flex-wrap gap-3 justify-content-center my-2 my-md-0">
          <Link to="/" className="nav-link text-dark">Home</Link>
          <Link to='/user-blogs' className="nav-link text-dark">Your blogs</Link>
          <Link to="/create-blog" className="nav-link text-dark">Create Blog</Link>
          <Link to="/about" className="nav-link text-dark">About</Link>
        </div>

        <div>
          {user ? <LogoutButton /> : null}
        </div>
      </div>
    </nav>
  );
}
