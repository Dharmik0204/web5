import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { Link, useNavigate, useParams } from "react-router-dom";
import toast from "react-hot-toast";
import { authApi } from "../services/authService";
import { Button } from "../components/ui/Button";
import { Input } from "../components/ui/Input";

const schema = z.object({
  password: z.string().min(6),
  confirm: z.string().min(6),
}).refine((d) => d.password === d.confirm, { message: "Passwords do not match", path: ["confirm"] });

export function ResetPasswordPage() {
  const { token } = useParams();
  const navigate = useNavigate();
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm({ resolver: zodResolver(schema) });

  const onSubmit = async (values) => {
    try {
      await authApi.resetPassword(token, { password: values.password });
      toast.success("Password updated");
      navigate("/login");
    } catch (err) {
      toast.error(err.response?.data?.message || "Reset failed");
    }
  };

  return (
    <div className="auth-shell">
      <form onSubmit={handleSubmit(onSubmit)} className="card auth-card glass">
        <h1>Reset Password</h1>
        <Input label="New Password" type="password" error={errors.password?.message} {...register("password")} />
        <Input label="Confirm Password" type="password" error={errors.confirm?.message} {...register("confirm")} />
        <Button type="submit" loading={isSubmitting} className="w-full">Update password</Button>
        <p className="small auth-footer"><Link to="/login">Back to login</Link></p>
      </form>
    </div>
  );
}
