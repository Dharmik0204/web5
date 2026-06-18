import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { Link } from "react-router-dom";
import toast from "react-hot-toast";
import { authApi } from "../services/authService";
import { Button } from "../components/ui/Button";
import { Input } from "../components/ui/Input";

const schema = z.object({ email: z.string().email() });

export function ForgotPasswordPage() {
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm({ resolver: zodResolver(schema) });

  const onSubmit = async (values) => {
    try {
      const res = await authApi.forgotPassword(values);
      toast.success(res.message);
      if (res.resetToken) {
        toast(`Demo reset token: ${res.resetToken}`, { duration: 8000 });
      }
    } catch (err) {
      toast.error(err.response?.data?.message || "Request failed");
    }
  };

  return (
    <div className="auth-shell">
      <form onSubmit={handleSubmit(onSubmit)} className="card auth-card glass">
        <h1>Forgot Password</h1>
        <p className="small">Enter your email to receive a reset token.</p>
        <Input label="Email" type="email" error={errors.email?.message} {...register("email")} />
        <Button type="submit" loading={isSubmitting} className="w-full">Send reset link</Button>
        <p className="small auth-footer"><Link to="/login">Back to login</Link></p>
      </form>
    </div>
  );
}
