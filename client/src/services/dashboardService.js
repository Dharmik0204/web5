import { api } from "./api";

export const dashboardApi = {
  admin: () => api.get("/dashboard/admin").then((r) => r.data),
  faculty: () => api.get("/dashboard/faculty").then((r) => r.data),
  student: () => api.get("/dashboard/student").then((r) => r.data),
};
