import { useForm } from "react-hook-form";
import { useAuth } from "../auth/AuthContext";
import { useNavigate } from "react-router-dom";
import "./style.css";

export default function Login() {
  const { register, handleSubmit } = useForm();
  const { login } = useAuth();
  const navigate = useNavigate();

  const onLogin = async (data) => {
    const success = await login(data.emailAddress, data.password);

    if (success) {
      navigate("/dashboard/view-items");
    } else {
      alert("Login failed: Check email or password");
    }
  }

  return (
    <div className="auth-container">
      <h2>Login Here</h2>
      <form onSubmit={handleSubmit(onLogin)}>
        <div className="form-group">
          <label>Email Address</label>
          <input
            {...register("emailAddress", { required: true })}
            type="email"
            placeholder="Enter email"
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

        <button type="submit">Login</button>

        <p className="auth-text">
          New user? <a href="/registration">Register here</a>
        </p>
      </form>
    </div>
  );
}
