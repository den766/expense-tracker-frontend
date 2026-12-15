import { API_URL } from "./api.js";


export async function getExpenses() {
  const response = await fetch(`${API_URL}/api/expenses`);

  if (!response.ok) {
    throw new Error("Failed to fetch expenses");
  }

  const data = await response.json();

  return data;
}

export async function createExpenses(expense) {
  const response = await fetch(`${API_URL}/api/expenses`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(expense),
  });

  if (!response.ok) {
    throw new Error("Failed to create expense");
  }

  return await response.json();
}

export async function deleteExpenseBackEnd(id) {
  const response = await fetch(`${API_URL}/api/expenses/${id}`, {
    method: "DELETE",
  });

   if (!response.ok) {
    throw new Error("Failed to delete expense");
  }
}

export async function updateExpenseBackend(id, editedExpenses) {
  const response = await fetch(`${API_URL}/api/expenses/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(editedExpenses),
  });

   if (!response.ok) {
    throw new Error("Failed to update expense");
  }

  return await response.json();
}
