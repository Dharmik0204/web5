export function getApiErrorMessage(error, fallback = "Something went wrong") {
  if (!error.response) {
    return "Cannot connect to server. Make sure the backend is running on port 5000 and MongoDB is started.";
  }
  const data = error.response.data;
  if (data?.errors?.length) {
    return data.errors.map((e) => e.msg).join(", ");
  }
  return data?.message || fallback;
}
