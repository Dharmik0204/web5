import { api } from "./api";

export const authApi = {
  login: (data) => api.post("/auth/login", data).then((r) => r.data),
  register: (data) => api.post("/auth/register", data).then((r) => r.data),
  forgotPassword: (data) => api.post("/auth/forgot-password", data).then((r) => r.data),
  resetPassword: (token, data) => api.post(`/auth/reset-password/${token}`, data).then((r) => r.data),
  profile: () => api.get("/auth/profile").then((r) => r.data),
};
