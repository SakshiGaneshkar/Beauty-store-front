import { useAuth } from "../auth/AuthContext"
import { useNavigate, Outlet } from "react-router-dom"
import "./style.css"

export default function Dashboard() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()

  const handleLogout = () => {
    logout()
    navigate("/")
  }

  return (
    <div>
      <header className="dashboard-header">
        <h3>Welcome, {user?.fullName}</h3>
        <div className="header-right">
          <button onClick={() => navigate("/dashboard/add-item")}>Add Item</button>
          <button onClick={() => navigate("/dashboard/view-items")}>View Items</button>
          <button className="logout-btn" onClick={handleLogout}>Logout</button>
        </div>
      </header>

      <main>
        <Outlet />
      </main>
    </div>
  )
}
