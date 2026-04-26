import api from "./axiosConfig.js";

export const createTrip = (tripData) => {
    return api.post("/trips", tripData);
};

export const getTrips = () => {
    return api.get("/trips");
};

export const editTrip = (tripData) => {
    return api.put(`/trips/${tripData.id}`, tripData);
};

export const deleteTrip = (tripId) => {
    return api.delete(`/trips/${tripId}`);
};

export const getTripById = (id) => {
    return api.get(`/trips/${id}`);
};
