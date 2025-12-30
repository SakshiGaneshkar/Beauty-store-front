import { Routes, Route, Navigate } from "react-router-dom"
import { useAuth } from "./auth/AuthContext"

import Login from "./components/Login"
import Registration from "./components/Registration"
import Dashboard from "./components/Dashboard"
import ProtectedRoute from "./routes/ProtectedRoute"

import AddItem from "./components/AddItem"
import ViewItems from "./components/ViewItems"

function App() {
  const { user } = useAuth()

  return (
    <Routes>
      <Route path="/" element={user ? <Navigate to="/dashboard/view-items" /> : <Login />} />
      <Route path="/registration" element={<Registration />} />

      <Route
        path="/dashboard"
        element={
          <ProtectedRoute>
            <Dashboard />
          </ProtectedRoute>
        }
      >
        <Route path="add-item" element={<AddItem />} />
        <Route path="edit-item/:id" element={<AddItem />} />
        <Route path="view-items" element={<ViewItems />} />
      </Route>
    </Routes>
  )
}

export default App
