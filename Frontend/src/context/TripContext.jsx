import { createContext, useContext, useEffect, useState } from "react";
import { getTrips } from "../api/tripApi.js";
import { useAuth } from "../context/AuthContext.jsx";

const TripContext = createContext(null);

export function TripProvider({ children }) {
    const [loading, setLoading] = useState(false);
    const [trips, setTrips] = useState([]);
    const { token } = useAuth();
    const fetchTrips = () => {
        setLoading(true);
        getTrips()
            .then((res) => {
                setTrips(res.data);
            })
            .finally(() => setLoading(false));
    };
    useEffect(() => {
        if (token) fetchTrips();
    }, [token]);

    const nextTrip = trips
        .filter((trip) => new Date(trip.startDate) >= new Date())
        .sort((a, b) => new Date(a.startDate) - new Date(b.startDate))[0];

    const numberOfCountries = new Set(trips.map((t) => t.country)).size;
    const totalDays = trips.reduce((sum, trip) => {
        const start = new Date(trip.startDate);
        const end = new Date(trip.endDate);
        const diff = Math.round((end - start) / (1000 * 60 * 60 * 24));
        return sum + (diff + 1);
    }, 0);
    return (
        <TripContext.Provider
            value={{
                trips,
                fetchTrips,
                numberOfCountries,
                totalDays,
                nextTrip,
                loading,
            }}
        >
            {children}
        </TripContext.Provider>
    );
}

export const useTrips = () => useContext(TripContext);