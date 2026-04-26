import api from "./axiosConfig.js";

export const getCurrentUser = () => {
    return api.get("/users/me");
};
