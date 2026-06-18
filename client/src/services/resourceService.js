import { api } from "./api";

export const resourceApi = {
  list: (endpoint, params) => api.get(`/${endpoint}`, { params }).then((r) => r.data),
  getOne: (endpoint, id) => api.get(`/${endpoint}/${id}`).then((r) => r.data),
  create: (endpoint, data) => api.post(`/${endpoint}`, data).then((r) => r.data),
  update: (endpoint, id, data) => api.put(`/${endpoint}/${id}`, data).then((r) => r.data),
  remove: (endpoint, id) => api.delete(`/${endpoint}/${id}`).then((r) => r.data),
  upload: (file) => {
    const formData = new FormData();
    formData.append("file", file);
    return api.post("/upload", formData, { headers: { "Content-Type": "multipart/form-data" } }).then((r) => r.data);
  },
  submitAssignment: (id, data) => api.post(`/assignments/${id}/submit`, data).then((r) => r.data),
  mySubmissions: () => api.get("/submissions/me").then((r) => r.data),
};

export const userApi = {
  listStudents: (params) => api.get("/users/students", { params }).then((r) => r.data),
  listFaculty: (params) => api.get("/users/faculty", { params }).then((r) => r.data),
  create: (data) => api.post("/users", data).then((r) => r.data),
  remove: (id) => api.delete(`/users/${id}`).then((r) => r.data),
};
