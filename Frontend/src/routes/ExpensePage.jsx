import Sidebar from "../components/Sidebar.jsx";
import "../styles/ExpensePage.css";
import { useTrips } from "../context/TripContext.jsx";
import { useCallback, useEffect, useState } from "react";
import { deleteExpense, getAllExpenses } from "../api/expenseApi.js";
import ExpenseModal from "../components/ExpenseModal.jsx";
import { Spinner } from "react-bootstrap";
import { NavLink } from "react-router-dom";
function ExpensePage() {
    const { trips } = useTrips();
    const [loading, setLoading] = useState(true);
    const [expenses, setExpenses] = useState([]);
    const [openModal, setOpenModal] = useState(false);
    const [tripId, setTripId] = useState(null);
    const [selectedExpense, setSelectedExpense] = useState(null);
    const [sortAsc, setSortAsc] = useState(true);

    const sortedTrips = [...trips].sort((a, b) =>
        sortAsc
            ? new Date(a.startDate) - new Date(b.startDate)
            : new Date(b.startDate) - new Date(a.startDate)
    );

    const fetchExpenses = () => {
        setLoading(true);
        getAllExpenses()
            .then((res) => setExpenses(res.data))
            .finally(() => setLoading(false));
    };

    useEffect(() => {
        fetchExpenses();
    }, []);

    const handleDeleteExpense = (id) => {
        deleteExpense(id).then(() => {
            fetchExpenses();
        });
    };

    return (
        <div className="d-flex">
            <Sidebar />
            {loading ? (
                <div
                    className="container-fluid expensePage d-flex justify-content-center align-items-center"
                    style={{ height: "80vh" }}
                >
                    <Spinner animation="border" variant="success" />
                </div>
            ) : (
                <div className="container-fluid expensePage">
                    <div className="d-flex row ">
                        <div className="col-10 ">
                            <p className="fs-3 fw-semibold m-0">My expenses</p>
                            <p className="fs-6 text-muted m-0">
                                {expenses.length} expenses total
                            </p>
                        </div>
                        <div className="col-2 d-flex align-items-center justify-content-end px-5">
                            <button
                                className="btn btn-outline-secondary fs-6"
                                onClick={() => setSortAsc(!sortAsc)}
                            >
                                {sortAsc ? "↑ Date" : "↓ Date"}
                            </button>
                        </div>
                    </div>
                    <div className="row p-3">
                        {trips.length <= 0 ? (
                            <div className="vh-100 justify-content-center align-items-center d-flex flex-column notripcard gap-3">
                                <p className="fs-5">No trips yet</p>
                                <NavLink to="/trips" className="text-black fs-6">
                                    Add your first trip here
                                </NavLink>
                            </div>
                        ) : (
                            <div>
                                {sortedTrips.map((trip, index) => (
                                    <div className="row m-2 tripCard p-3" key={index}>
                                        <div className="col-9  p-0">
                                            <p className="fs-4 fw-semibold m-0">
                                                {trip?.city}, {trip?.country}
                                            </p>
                                            <p className="text-muted fs-6">
                                                {trip?.startDate} - {trip?.endDate}
                                            </p>
                                        </div>
                                        <div className="col-1 d-flex align-items-center justify-content-end">
                                            <p className="m-0">
                                                €
                                                {expenses
                                                    .filter((e) => e.tripId === trip.id)
                                                    .reduce((a, e) => a + Number(e.amount), 0)}
                                            </p>
                                        </div>
                                        <div className="col-2 d-flex align-items-center justify-content-end p-0">
                                            <button
                                                className="btn btn-outline-success w-100 p"
                                                onClick={() => {
                                                    setOpenModal(true);
                                                    setTripId(trip.id);
                                                    setSelectedExpense(null);
                                                }}
                                            >
                                                {" "}
                                                + Add expense
                                            </button>
                                        </div>

                                        {expenses
                                            .filter((e) => e.tripId === trip.id)
                                            .map((expense, index) => (
                                                <div className="d-flex p-0" key={expense.id}>
                                                    <div className="col-2 d-flex align-items-center">
                                                        <p className="m-0">{expense?.category}</p>
                                                    </div>
                                                    <div className="col-5 d-flex align-items-center">
                                                        <p className="m-0 text-muted fst-italic">
                                                            {expense?.note}
                                                        </p>
                                                    </div>
                                                    <div className="col-3 d-flex align-items-center justify-content-end p-2">
                                                        <p className="m-0">€{expense?.amount}</p>
                                                    </div>

                                                    <div className="col-2 d-flex align-items-center justify-content-end">
                                                        <button
                                                            className="btn btn-outline-secondary me-3 w-50"
                                                            onClick={() => {
                                                                setOpenModal(true);
                                                                setSelectedExpense(expense);
                                                                setTripId(trip.id);
                                                            }}
                                                        >
                                                            Edit
                                                        </button>
                                                        <button
                                                            className="btn btn-outline-danger w-50"
                                                            onClick={() => {
                                                                const confirmBox = window.confirm(
                                                                    "Are you sure you want to delete this expense?"
                                                                );
                                                                if (confirmBox) {
                                                                    handleDeleteExpense(expense.id);
                                                                }
                                                            }}
                                                        >
                                                            Delete
                                                        </button>
                                                    </div>
                                                </div>
                                            ))}
                                        <hr className="mt-2" />
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                </div>
            )}

            <ExpenseModal
                show={openModal}
                onHide={() => {
                    setOpenModal(false);
                    setSelectedExpense(null);
                }}
                tripId={tripId}
                onSuccess={fetchExpenses}
                expense={selectedExpense}
            />
        </div>
    );
}

export default ExpensePage;