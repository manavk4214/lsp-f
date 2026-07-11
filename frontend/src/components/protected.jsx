import { Navigate } from "react-router-dom";

export default function ProtectedRoute({ children }) {
  const access = localStorage.getItem("access");
  if (!access || access === "null" || access === "undefined") {
    localStorage.removeItem("access");
    return <Navigate to="/login" replace />;
  }


  return children;
}
