const API = "http://localhost:5000/api/v1";

const handleResponse = async (res) => {
  if (res.status === 401) {
    localStorage.removeItem("token");
    window.location.href = "/login";
    return;
  }
  return res.json();
};

// SIGNUP
export const signup = async (data) => {
  const res = await fetch(`${API}/auth/signup`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  return handleResponse(res);
};

// LOGIN
export const login = async (data) => {
  const res = await fetch(`${API}/auth/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  return handleResponse(res);
};

// GET TASKS
export const getTasks = async () => {
  const res = await fetch(`${API}/tasks`, {
    headers: { Authorization: localStorage.getItem("token") },
  });
  return handleResponse(res);
};

// CREATE TASK
export const createTask = async (title) => {
  const res = await fetch(`${API}/tasks`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: localStorage.getItem("token"),
    },
    body: JSON.stringify({ title }),
  });
  return handleResponse(res);
};

// DELETE TASK
export const deleteTask = async (id) => {
  const res = await fetch(`${API}/tasks/${id}`, {
    method: "DELETE",
    headers: { Authorization: localStorage.getItem("token") },
  });
  return handleResponse(res);
};
