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
import { Input, Select } from "../components/ui/Input";

const schema = z.object({
  name: z.string().min(2, "Name is required"),
  email: z.string().email(),
  password: z.string().min(6),
  role: z.enum(["student", "faculty"]),
  rollNumber: z.string().optional(),
});

export function RegisterPage() {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { register, handleSubmit, watch, formState: { errors, isSubmitting } } = useForm({
    resolver: zodResolver(schema),
    defaultValues: { role: "student" },
  });

  const role = watch("role");

  const onSubmit = async (values) => {
    try {
      const res = await authApi.register(values);
      dispatch(setAuth({ token: res.token, user: { _id: res.user._id, name: res.user.name, email: res.user.email, role: res.user.role } }));
      toast.success("Account created");
      navigate(getRoleHome(res.user.role));
    } catch (err) {
      toast.error(getApiErrorMessage(err, "Registration failed"));
    }
  };

  return (
    <div className="auth-shell">
      <form onSubmit={handleSubmit(onSubmit)} className="card auth-card glass">
        <div className="auth-brand">
          <h1>Create Account</h1>
          <p className="small">Join CampusOne as a student or faculty member</p>
        </div>
        <Input label="Full Name" error={errors.name?.message} {...register("name")} />
        <Input label="Email" type="email" error={errors.email?.message} {...register("email")} />
        <Input label="Password" type="password" error={errors.password?.message} {...register("password")} />
        <Select label="Role" error={errors.role?.message} {...register("role")}>
          <option value="student">Student</option>
          <option value="faculty">Faculty</option>
        </Select>
        {role === "student" && <Input label="Roll Number (optional)" {...register("rollNumber")} />}
        <Button type="submit" loading={isSubmitting} className="w-full">Create account</Button>
        <p className="small auth-footer">Already have an account? <Link to="/login">Login</Link></p>
      </form>
    </div>
  );
}
