import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { Link, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { useDispatch } from "react-redux";
import { setAuth } from "../store/slices/authSlice";
import { authApi } from "../services/authService";
import { getRoleHome } from "../routes/RoleRoute";
import { getApiErrorMessage } from "../utils/getApiErrorMessage";
import { Button } from "../components/ui/Button";
import { Input } from "../components/ui/Input";

const schema = z.object({
  email: z.string().email("Enter a valid email"),
  password: z.string().min(6, "Password must be at least 6 characters"),
});

export function LoginPage() {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm({ resolver: zodResolver(schema) });

  const onSubmit = async (values) => {
    try {
      const res = await authApi.login(values);
      dispatch(setAuth({ token: res.token, user: { _id: res.user._id, name: res.user.name, email: res.user.email, role: res.user.role } }));
      toast.success("Welcome back!");
      navigate(getRoleHome(res.user.role));
    } catch (err) {
      toast.error(getApiErrorMessage(err, "Login failed"));
    }
  };

  return (
    <div className="auth-shell">
      <form onSubmit={handleSubmit(onSubmit)} className="card auth-card glass">
        <div className="auth-brand">
          <h1>Welcome Back</h1>
          <p className="small">Sign in to your CampusOne account</p>
        </div>
        <Input label="Email" type="email" error={errors.email?.message} {...register("email")} />
        <Input label="Password" type="password" error={errors.password?.message} {...register("password")} />
        <Link to="/forgot-password" className="small auth-link">Forgot password?</Link>
        <Button type="submit" loading={isSubmitting} className="w-full">Sign in</Button>
        <p className="small auth-footer">No account? <Link to="/register">Create one</Link></p>
      </form>
    </div>
  );
}
