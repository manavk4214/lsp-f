import { Navigate, useNavigate } from "react-router-dom"

export default function Dashboard() {
  const navigate = useNavigate();
  const logout = ()=>{
    localStorage.removeItem("access");
    navigate("/login", { replace: true });
  }
  return (
    <div className="main">
      <h1>dashboard</h1>
      <button onClick={logout}>Logout</button>
    </div>
  )
}
