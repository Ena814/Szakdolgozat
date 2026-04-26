import Sidebar from "../components/Sidebar";
import "../styles/Dashboard.css";
import { useEffect, useState } from "react";
import { getCurrentUser } from "../api/userApi.js";
import { Spinner } from "react-bootstrap";
import { useTrips } from "../context/TripContext.jsx";
import TripModal from "../components/TripModal";
import { getAllExpenses } from "../api/expenseApi.js";
import {
    Bar,
    BarChart,
    Cell,
    Legend,
    Pie,
    PieChart,
    ResponsiveContainer,
    Tooltip,
    XAxis,
    YAxis,
} from "recharts";

function Dashboard() {
    const [openModal, setOpenModal] = useState(false);
    const [loading, setLoading] = useState(false);
    const [user, setUser] = useState(null);
    const { trips, nextTrip, numberOfCountries, totalDays } = useTrips();
    const [expenses, setExpenses] = useState(null);
    const today = new Date().toLocaleDateString("en-US", {
        year: "numeric",
        month: "long",
        day: "numeric",
        weekday: "long",
    });

    useEffect(() => {
        setLoading(true);
        Promise.all([getCurrentUser(), getAllExpenses()])
            .then(([userRes, expensesRes]) => {
                setUser(userRes.data);
                setExpenses(expensesRes.data);
            })
            .finally(() => setLoading(false));
    }, []);

    const expensesByCategory = expenses?.reduce((acc, cur) => {
        if (acc[cur.category]) {
            acc[cur.category] += Number(cur.amount);
        } else {
            acc[cur.category] = Number(cur.amount);
        }
        return acc;
    }, {});

    const pieData = Object.entries(expensesByCategory || {})
        .map(([name, value]) => ({ name, value }))
        .sort((a, b) => b.value - a.value);

    const colors = ["#146C43", "#198754", "#20c997", "#75b798", "#a3cfbb"];

    const daysByCountry = trips?.reduce((acc, cur) => {
        const days =
            Math.round(
                (new Date(cur.endDate) - new Date(cur.startDate)) /
                (1000 * 60 * 60 * 24)
            ) + 1;
        if (acc[cur.country]) {
            acc[cur.country] += days;
        } else {
            acc[cur.country] = days;
        }
        return acc;
    }, {});

    const barData = Object.entries(daysByCountry || {})
        .map(([name, value]) => ({ name, value }))
        .sort((a, b) => b.value - a.value)
        .slice(0, 5);
    const totalExpenses = Number(
        expenses?.reduce((acc, cur) => acc + Number(cur.amount), 0).toFixed(2)
    );

    return (
        <div className="d-flex">
            <Sidebar />
            <div className="dashboard container-fluid p-4">
                {loading ? (
                    <div
                        className="d-flex justify-content-center align-items-center"
                        style={{ height: "80vh" }}
                    >
                        <Spinner animation="border" variant="success" />
                    </div>
                ) : (
                    <div className="row g-3">
                        <div className="col-10 mt-4">
                            <p className="text-muted fs-6 m-0 p-0">{today}</p>
                            <p className="fs-3 m-0 p-0">Hello {user?.username}!</p>
                        </div>
                        <div className="col-2 mt-4 text-end">
                            <button
                                className="btn btn-primary text-white"
                                onClick={() => setOpenModal(true)}
                            >
                                + New trip
                            </button>
                        </div>

                        <div className="col-12 mt-3">
                            <div className="nextTripBody h-100 p-3">
                                {nextTrip ? (
                                    <div>
                                        <p className="text-white opacity-75 fs-6 m-0">Next trip</p>
                                        <p className="text-white fs-4 fw-semibold m-0">
                                            {nextTrip?.city}, {nextTrip?.country}
                                        </p>
                                        <p className="text-white fs-6 m-0">
                                            {nextTrip?.startDate
                                                ? new Date(nextTrip.startDate).toLocaleDateString(
                                                    "en-US",
                                                    { year: "numeric", month: "long", day: "numeric" }
                                                )
                                                : ""}{" "}
                                            -{" "}
                                            {nextTrip?.endDate
                                                ? new Date(nextTrip.endDate).toLocaleDateString(
                                                    "en-US",
                                                    { year: "numeric", month: "long", day: "numeric" }
                                                )
                                                : ""}
                                        </p>
                                    </div>
                                ) : (
                                    <div className="d-flex align-items-center justify-content-center">
                                        <p className="text-white m-0 fs-5 fw-semibold nonexttrip">
                                            You have no upcoming trips
                                        </p>
                                    </div>
                                )}
                            </div>
                        </div>

                        <div className="col-3">
                            <div className="statcard justify-content-center align-items-center h-100 p-3">
                                <p className="opacity-75 fs-6 m-0">Number of all trips</p>
                                <p className="fs-3 m-0 fw-semibold">{trips.length}</p>
                            </div>
                        </div>
                        <div className="col-3">
                            <div className="statcard h-100 p-3">
                                <p className="opacity-75 fs-6 m-0">
                                    Number of visited countries
                                </p>
                                <p className="fs-3 m-0 fw-semibold">{numberOfCountries}</p>
                            </div>
                        </div>
                        <div className="col-3">
                            <div className="statcard h-100 p-3">
                                <p className="opacity-75 fs-6 m-0">Days on the road</p>
                                <p className="fs-3 m-0 fw-semibold">{totalDays}</p>
                            </div>
                        </div>
                        <div className="col-3">
                            <div className="statcard h-100 p-3">
                                <p className="opacity-75 fs-6 m-0">Total expenses</p>
                                <p className="fs-3 m-0 fw-semibold">€{totalExpenses}</p>
                            </div>
                        </div>

                        {trips.length > 0 ? (
                            <div className="col-6">
                                <div className="statcard h-100 p-3">
                                    <p className="fs-5 fw-semibold">Expenses by category</p>
                                    <ResponsiveContainer width="100%" height={300}>
                                        <PieChart>
                                            <Pie
                                                data={pieData}
                                                dataKey="value"
                                                nameKey="name"
                                                cx="50%"
                                                cy="50%"
                                                outerRadius={100}
                                            >
                                                {pieData.map((entry, index) => (
                                                    <Cell
                                                        key={index}
                                                        fill={colors[index % colors?.length]}
                                                    />
                                                ))}
                                            </Pie>
                                            <Tooltip />
                                            <Legend
                                                iconSize={20}
                                                wrapperStyle={{ fontSize: "15px" }}
                                            />
                                        </PieChart>
                                    </ResponsiveContainer>
                                </div>
                            </div>
                        ) : null}

                        {trips.length > 0 ? (
                            <div className="col-6">
                                <div className="statcard h-100 p-3">
                                    <p className="fs-5 fw-semibold">Days by country</p>
                                    <ResponsiveContainer width="100%" height={300}>
                                        <BarChart data={barData}>
                                            <XAxis dataKey="name" />
                                            <YAxis />
                                            <Tooltip />
                                            <Bar dataKey="value" fill="#146C43" />
                                        </BarChart>
                                    </ResponsiveContainer>
                                </div>
                            </div>
                        ) : null}
                    </div>
                )}
            </div>

            <TripModal show={openModal} onHide={() => setOpenModal(false)} />
        </div>
    );
}

export default Dashboard;