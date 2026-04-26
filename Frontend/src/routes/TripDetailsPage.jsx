import { useEffect, useState } from "react";
import { getTripById } from "../api/tripApi.js";
import { useParams } from "react-router-dom";
import Sidebar from "../components/Sidebar.jsx";
import "../styles/TripDetailsPage.css";
import { getDaysFromTrip } from "../api/dayApi.js";
import DayDetails from "../components/DayDetails.jsx";
import { Spinner } from "react-bootstrap";

function TripDetailsPage() {
    const { id } = useParams();
    const [trip, setTrip] = useState(null);
    const [days, setDays] = useState([]);
    const [selectedDay, setSelectedDay] = useState();
    const [selectedDayIndex, setSelectedDayIndex] = useState(null);
    const [loading, setLoading] = useState(true);

    const fetchDays = () => {
        getDaysFromTrip(id).then((res) => {
            setDays(res.data);
            if (selectedDay) {
                setSelectedDay(res.data.find((d) => d.id === selectedDay.id));
            }
        });
    };
    useEffect(() => {
        setLoading(true);
        Promise.all([getTripById(id), getDaysFromTrip(id)])
            .then(([tripRes, daysRes]) => {
                setTrip(tripRes.data);
                setDays(daysRes.data);
            })
            .finally(() => setLoading(false));
    }, [id]);
    return (
        <div className="d-flex">
            <Sidebar />
            {loading ? (
                <div
                    className="container-fluid d-flex justify-content-center align-items-center"
                    style={{ height: "80vh" }}
                >
                    <Spinner animation="border" variant="success" />
                </div>
            ) : (
                <div className="container-fluid">
                    <div className="row h-100">
                        <div className="col-4 pt-3">
                            <div>
                                <p className="fs-5 fw-semibold m-0">
                                    {trip?.city}, {trip?.country}
                                </p>
                                <p className="text-muted">
                                    {trip?.startDate} - {trip?.endDate}
                                </p>
                            </div>
                            <hr />
                            <div>
                                {days.map((day, index) => (
                                    <div
                                        className={`dayListItem mt-3 p-2 ${
                                            selectedDay?.id === day.id ? "bg-success text-white" : ""
                                        }`}
                                        key={day.id}
                                        onClick={() => {
                                            setSelectedDay(day);
                                            setSelectedDayIndex(index + 1);
                                        }}
                                    >
                                        <p className="fw-semibold fs-5 m-0">Day {index + 1}</p>
                                        <p className="m-0 opacity-75">
                                            {day?.date} · {day?.programs.length} programs
                                        </p>
                                    </div>
                                ))}
                            </div>
                        </div>

                        <DayDetails
                            selectedDay={selectedDay}
                            fetchDays={fetchDays}
                            selectedDayIndex={selectedDayIndex}
                        />
                    </div>
                </div>
            )}
        </div>
    );
}
export default TripDetailsPage;