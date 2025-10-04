import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { AuthProvider } from "./components/AuthContext";
import Login from "./components/Login";
import Register from "./components/Register";
import CreateBlog from "./components/CreateBlog";
import Dashboard from "./components/Dashboard";
import ProtectedRoute from "./components/ProtectedRoute";
import '../node_modules/bootstrap/dist/css/bootstrap.min.css';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import FullPost from "./components/FullPost";
import Nav from "./components/Nav";
import UserBlogs from "./components/UserBlogs";
import Profile from "./components/Profile";
import About from "./components/About";
import Bottom from "./components/Bottom";

function App() {
  return (
    <Router>
      <AuthProvider>
        <div className="d-flex flex-column min-vh-100">
          <Nav />

          <div className="flex-grow-1">
            <Routes>
              <Route path="/" element={<Dashboard />} />
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />
              <Route path="/post/:id" element={<FullPost />} />
              <Route path="/user-blogs" element={<ProtectedRoute><UserBlogs /></ProtectedRoute>} />
              <Route path="/user-profile" element={<ProtectedRoute><Profile /></ProtectedRoute>} /> 
              <Route path="/create-blog" element={<ProtectedRoute><CreateBlog /></ProtectedRoute>}/>
              <Route path="/about" element={<About />} />
            </Routes>
          </div>

          <Bottom />
          <ToastContainer position="top-right" autoClose={3000} />
        </div>
      </AuthProvider>
    </Router>
  );
}

export default App;
