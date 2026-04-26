import api from "./axiosConfig.js";

export const getDaysFromTrip = (tripId) => {
    return api.get(`/trips/${tripId}/days`);
};
