import { useContext } from "react";
import { AuthContext } from "./AuthContext";

export default function LogoutButton() {
  const { logout } = useContext(AuthContext);
  return <button onClick={logout} className="btn btn-secondary mx-3">Logout</button>;
}
