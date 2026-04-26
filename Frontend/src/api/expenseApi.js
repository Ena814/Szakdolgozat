import api from "./axiosConfig.js";

export const getAllExpenses = () => {
    return api.get(`/expenses`);
};

export const createExpense = (expenseData) => {
    return api.post(`/expenses`, expenseData);
};

export const updateExpense = (expenseData) => {
    return api.put(`/expenses/${expenseData.id}`, expenseData);
};

export const deleteExpense = (expenseId) => {
    return api.delete(`/expenses/${expenseId}`);
};

export const getExpensesFromTrip = (tripId) => {
    return api.get(`/expenses/trip/${tripId}`);
};
