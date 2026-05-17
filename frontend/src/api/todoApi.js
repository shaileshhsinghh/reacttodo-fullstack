const BASE_URL = "http://localhost:3000/api";

export const fetchAllTodos = async () => {
  const res = await fetch(`${BASE_URL}/seeall`);
  const data = await res.json();
  return data.data || data;
};

export const createTodo = async (title, description) => {
  const res = await fetch(`${BASE_URL}/create`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ title, description }),
  });
  const data = await res.json();
  return data.data;
};