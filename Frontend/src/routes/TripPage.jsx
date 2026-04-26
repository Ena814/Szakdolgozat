import Sidebar from "../components/Sidebar.jsx";
import '../styles/TripPage.css'
import {useTrips} from "../context/TripContext.jsx";
import TripModal from "../components/TripModal.jsx";
import {useEffect, useState} from "react";
import {deleteTrip} from "../api/tripApi.js";
import {NavLink} from "react-router-dom";
import ExpenseModal from "../components/ExpenseModal.jsx";
import {Spinner} from "react-bootstrap";

function TripPage(){
    const { trips, fetchTrips, loading } = useTrips()
    const [openModal, setOpenModal] = useState(false);
    const [selectedTrip, setSelectedTrip] = useState(null);
    const [expenseOpenModal, setExpenseOpenModal] = useState(false);
    const [sortAsc, setSortAsc] = useState(true)

    const sortedTrips = [...trips].sort((a, b) =>
        sortAsc
            ? new Date(a.startDate) - new Date(b.startDate)
            : new Date(b.startDate) - new Date(a.startDate)
    )
    const handleDeleteTrip = (tripId) => {
        deleteTrip(tripId)
            .then(() => fetchTrips());
    }

    return(
        <div className="d-flex">
            <Sidebar/>
            {loading ? (
                    <div className="container-fluid tripPage d-flex justify-content-center align-items-center" style={{height: '80vh'}}>
                        <Spinner animation="border" variant="success" />
                    </div>):
                (
            <div className="tripPage container-fluid p-4">
                <div className="row g-3">
                    <div className="col-2">
                        <p className="fs-3 m-0 p-0 fw-semibold" >My trips</p>
                        <p className="fs-6 m-0 p-0 text-muted">{trips.length} trips total</p>

                    </div>
                    <div className="col-7 d-flex align-items-center">
                    <button className="btn btn-outline-secondary" onClick={() => setSortAsc(!sortAsc)}>
                        {sortAsc ? "↑ Date" : "↓ Date"}
                    </button>
                    </div>
                    <div className="d-flex col-3 justify-content-end align-items-center">
                        <button className="btn btn-primary fs-5" onClick={() => {setSelectedTrip(null); setOpenModal(true)}}>
                            + New trip
                        </button>
                    </div>
                    {trips.length <= 0 ? (
                        <div className="vh-100 justify-content-center align-items-center d-flex notripcard">
                            <p className="text-muted">No trips yet, add your first trip</p>
                        </div>
                    ) : (

                        sortedTrips.map((trip, i) => (
                                <div className="row g-2 ps-3 tripListElement mt-3" key={trip.id}>
                                    <div className="col-6 p-0">
                                        <p className="fs-4 fw-semibold m-0">
                                            {trip.country}, {trip.city}
                                        </p>
                                        <p className="text-muted">{trip.startDate} - {trip.endDate} </p>
                                    </div>
                                    <div className="col-6 d-flex align-items-center justify-content-end ">
                                        <NavLink to={`/trips/${trip.id}`}>
                                            <button className="btn btn-outline-success me-3">Details</button>
                                        </NavLink>
                                        <button className="btn btn-outline-secondary me-3" onClick={() => {setSelectedTrip(trip); setOpenModal(true);}} >Edit</button>
                                        <button className="btn btn-outline-danger me-3"
                                                onClick={() =>
                                                {const confirmBox = window.confirm("Are you sure you want to delete this trip?")
                                                    if (confirmBox) {
                                                        handleDeleteTrip(trip.id);
                                                    }
                                                }}>Delete</button>
                                        <button className={"btn btn-primary"}
                                                onClick={() => {
                                                    setSelectedTrip(trip);
                                                    setExpenseOpenModal(true);
                                                }}>Add expense</button>
                                    </div>

                                </div>
                            ))
                    )}


                </div>

            </div>)}

        <TripModal show={openModal} onHide={() => { setOpenModal(false); setSelectedTrip(null); }} trip={selectedTrip}/>
        <ExpenseModal show={expenseOpenModal} onHide ={() => setExpenseOpenModal(false)} tripId={selectedTrip?.id}></ExpenseModal>
        </div>
    )
}

export default TripPage;