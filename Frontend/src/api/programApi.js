import api from "./axiosConfig.js";

export const createProgram = (tripId, dayId, programData) => {
    return api.post(`/trips/${tripId}/days/${dayId}/programs`, programData);
};

export const getPrograms = (tripId, dayId) => {
    return api.get(`/trips/${tripId}/days/${dayId}/programs`);
};

export const deleteProgram = (tripId, dayId, programId) => {
    return api.delete(`/trips/${tripId}/days/${dayId}/programs/${programId}`);
};
export const updateProgram = (tripId, dayId, programId, programData) => {
    return api.put(
        `/trips/${tripId}/days/${dayId}/programs/${programId}`,
        programData,
    );
};
