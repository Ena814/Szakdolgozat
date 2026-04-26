import { useTrips } from "../context/TripContext.jsx";
import { useEffect, useMemo, useState } from "react";
import { getAllExpenses, getExpensesFromTrip } from "../api/expenseApi.js";
import Sidebar from "../components/Sidebar.jsx";
import "../styles/StatPage.css";
import { Dropdown, Spinner } from "react-bootstrap";
import {
    Bar,
    BarChart,
    Legend,
    Pie,
    PieChart,
    Tooltip,
    XAxis,
    YAxis,
    Cell,
    ResponsiveContainer,
} from "recharts";
function StatPage() {
    const { trips } = useTrips();
    const [loading, setLoading] = useState(false);
    const [selectedTrip, setSelectedTrip] = useState(null);
    const [expenses, setExpenses] = useState(null);

    useEffect(() => {
        if (trips.length > 0 && !selectedTrip) setSelectedTrip(trips[0]);
    }, [trips]);

    useEffect(() => {
        if (!selectedTrip) {
            return;
        }
        setLoading(true);

        getExpensesFromTrip(selectedTrip.id)
            .then((res) => {
                setExpenses(res.data);
                console.log(res.data);
            })
            .finally(() => setLoading(false));
    }, [selectedTrip]);

    const total = expenses?.reduce(
        (acc, cur) => acc + new Number(cur?.amount),
        0
    );

    const days =
        Math.round(
            new Date(selectedTrip?.endDate) - new Date(selectedTrip?.startDate)
        ) /
        (1000 * 60 * 60 * 24) +
        1;
    const avgExpense = (total / days).toFixed(2);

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
    const topFive = [...(expenses || [])]
        .sort((a, b) => b.amount - a.amount)
        .slice(0, 5);
    const colors = ["#146C43", "#198754", "#20c997", "#75b798", "#a3cfbb"];

    return (
        <div className="d-flex">
            <Sidebar />

            {loading ? (
                <div
                    className="container-fluid statPage d-flex justify-content-center align-items-center"
                    style={{ height: "80vh" }}
                >
                    <Spinner animation="border" variant="success" />
                </div>
            ) : (
                <div className="statPage container-fluid p-3">
                    <div className="row g-3">
                        <div className="col-6">
                            <p className="fw-semibold fs-3 m-0 p-0">Statistics</p>
                        </div>
                        <div className="col-6 d-flex align-items-center justify-content-end"></div>

                        <div className="col-12 d-flex ">
                            <Dropdown className="w-100">
                                <Dropdown.Toggle
                                    className="w-100 fs-5"
                                    size="lg"
                                    variant="outline-success"
                                >
                                    {selectedTrip
                                        ? selectedTrip?.country +
                                        ", " +
                                        selectedTrip?.city +
                                        " (" +
                                        selectedTrip?.startDate +
                                        " - " +
                                        selectedTrip?.endDate +
                                        ")"
                                        : "Please select a trip"}
                                </Dropdown.Toggle>
                                <Dropdown.Menu className="w-100">
                                    {trips.map((trip) => (
                                        <Dropdown.Item
                                            key={trip?.id}
                                            onClick={() => setSelectedTrip(trip)}
                                        >
                                            {trip?.city}, {trip?.country} ({trip?.startDate} -{" "}
                                            {trip?.endDate})
                                        </Dropdown.Item>
                                    ))}
                                </Dropdown.Menu>
                            </Dropdown>
                        </div>

                        {!selectedTrip ? (
                            ""
                        ) : (
                            <div className="row g-2">
                                <div className="col-4">
                                    <div className="statcard h-100 p-3 ">
                                        <p className="opacity-75 fs-6 m-0">Total expense</p>
                                        <p className="fs-3 m-0 fw-semibold">€{total}</p>
                                    </div>
                                </div>
                                <div className="col-4">
                                    <div className="statcard h-100 p-3 ">
                                        <p className="opacity-75 fs-6 m-0">Avg. expense/day</p>
                                        <p className="fs-3 m-0 fw-semibold">€{avgExpense}</p>
                                    </div>
                                </div>

                                <div className="col-4">
                                    <div className="statcard h-100 p-3 ">
                                        <p className="opacity-75 fs-6 m-0">Top category</p>
                                        <p className="fs-3 m-0 fw-semibold">{pieData[0]?.name}</p>
                                    </div>
                                </div>
                                <div className="col-6">
                                    <div className="statcard h-100 p-3">
                                        <p className="fs-4 fw-semibold">Expenses by category</p>
                                        <div>
                                            <ResponsiveContainer width="100%" height="300">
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
                                                        iconSize="20"
                                                        wrapperStyle={{ fontSize: "15px" }}
                                                    />
                                                </PieChart>
                                            </ResponsiveContainer>
                                        </div>
                                    </div>
                                </div>
                                <div className="col-6">
                                    <div className="statcard h-100 p-3">
                                        <p className="fs-4 fw-semibold text-center">
                                            Top highest expenses
                                        </p>
                                        {topFive.map((item, index) => (
                                            <div
                                                key={index}
                                                className="d-flex justify-content-between align-items-center mb-2"
                                            >
                                                <div className=" fs-5 col-1 fw-semibold">
                                                    €{item.amount}
                                                </div>
                                                <div className=" fs-5 col-7 text-center text-muted">
                                                    {item.category}
                                                </div>
                                                <div className="col-4 fs-5 text-center fst-italic text-muted">
                                                    {item.note.slice(0, 30) || "-"}
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            )}
        </div>
    );
}
export default StatPage;