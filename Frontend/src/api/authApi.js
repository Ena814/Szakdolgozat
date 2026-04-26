import api from "./axiosConfig.js";

export const login = (username, password) => {
    return api.post(`/auth/login`, { username, password });
};

export const registerUser = (username, email, password, confirmPassword) => {
    return api.post(`/auth/register`, {
        username,
        email,
        password,
        confirmPassword,
    });
};
