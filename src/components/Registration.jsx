import { useForm } from "react-hook-form"
import { useAuth } from "../auth/AuthContext"
import { useNavigate } from "react-router-dom"
import "./style.css"

export default function Registration() {
  const { register, handleSubmit } = useForm()
  const { registerUser } = useAuth()
  const navigate = useNavigate()

  const onRegister = async (data) => {
    try {
      const success = await registerUser(
        data.fullName,
        data.emailAddress,
        data.mobileNo,
        data.password
      )

      if (success) {
        navigate("/dashboard/view-items")
      } else {
        alert("Registration failed: Email may already exist.")
      }
    } catch (err) {
      console.error(err)
      alert(err.message)
    }
  }

  return (
    <div className="auth-container">
      <h2>Register Here</h2>
      <form onSubmit={handleSubmit(onRegister)}>
        <div className="form-group">
          <label>Full Name</label>
          <input
            {...register("fullName", { required: true })}
            type="text"
            placeholder="Enter full name"
          />
        </div>

        <div className="form-group">
          <label>Email Address</label>
          <input
            {...register("emailAddress", { required: true })}
            type="email"
            placeholder="Enter email"
          />
        </div>

        <div className="form-group">
          <label>Mobile Number</label>
          <input
            {...register("mobileNo", { required: true })}
            type="text"
            placeholder="Enter mobile number"
          />
        </div>

        <div className="form-group">
          <label>Password</label>
          <input
            {...register("password", { required: true })}
            type="password"
            placeholder="Enter password"
          />
        </div>

        <button type="submit">Register</button>

        <p className="auth-text">
          Already have an account? <a href="/">Login here</a>
        </p>
      </form>
    </div>
  )
}
