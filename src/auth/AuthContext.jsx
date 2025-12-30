import { createContext, useContext, useState } from "react"
import Cookies from "js-cookie"
import axiosInstance from "../utils/axiosInstance"

export const AuthContext = createContext()

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(
    Cookies.get("user") ? JSON.parse(Cookies.get("user")) : null
  );

  const login = async (emailAddress, password) => {
    try {
      const res = await axiosInstance.post("/login", { emailAddress, password })
      if (res.data.status && res.data.token) {
        const userData = { fullName: emailAddress.split("@")[0], emailAddress }
        Cookies.set("user", JSON.stringify(userData))
        Cookies.set("token", res.data.token)
        setUser(userData)
        return true
      }
      return false
    } catch (err) {
      console.error(err)
      return false
    }
  }

  const registerUser = async (fullName, emailAddress, mobileNo, password) => {
    try {
      const res = await axiosInstance.post("/register", { fullName, emailAddress, mobileNo, password })
      if (res.data.status && res.data.token) {
        const userData = { fullName, emailAddress }
        Cookies.set("user", JSON.stringify(userData))
        Cookies.set("token", res.data.token)
        setUser(userData)
        return true
      }
      return false
    } catch (err) {
      console.error(err)
      return false
    }
  }

  const logout = () => {
    Cookies.remove("user")
    Cookies.remove("token")
    setUser(null)
  }

  return (
    <AuthContext.Provider value={{ user, login, registerUser, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => useContext(AuthContext)
