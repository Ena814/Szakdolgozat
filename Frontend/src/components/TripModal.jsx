import {Form, Modal} from "react-bootstrap";
import {useForm} from "react-hook-form";
import {createTrip, editTrip} from "../api/tripApi.js";
import {useTrips} from "../context/TripContext.jsx";
import {useEffect, useState} from "react";
import {useShowToast} from "../context/ToastContext.jsx";

function TripModal({show, onHide, trip}) {
    const {register, handleSubmit, reset, formState: {errors}, getValues}  = useForm({
        defaultValues: {
            country: trip?.country,
            city: trip?.city,
            startDate: trip?.startDate,
            endDate: trip?.endDate,
        }
    });
    const {showToast} = useShowToast();
    const {fetchTrips} = useTrips();
    const [serverError, setServerError] = useState(null);
    const handleAddTrip = (data) => {
        createTrip(data)
            .then(() => {
                onHide();
                reset();
                fetchTrips();
                showToast("Trip successfully saved!")

            })
            .catch(error => setServerError(error.response.data.message));
    }

    const handleEditTrip = (data) => {
        editTrip({...data, id:trip.id})
            .then(() => {
                onHide();
                reset();
                fetchTrips();
                showToast("Trip successfully updated!")
            })
            .catch(error => setServerError(error.response.data.message));
    }

    useEffect(() => {
        if(trip) {
            reset ({
                country: trip.country,
                city: trip.city,
                startDate: trip.startDate,
                endDate: trip.endDate
            })
        }
    }, [trip])


    return (
        <Modal show={show} onHide={onHide}>
            <Modal.Header closeButton>
                <Modal.Title>{trip ? "Edit trip" : "Add trip"}</Modal.Title>
            </Modal.Header>
            <Modal.Body>
                <Form onSubmit={handleSubmit(trip ? handleEditTrip : handleAddTrip)}>
                    <Form.Label>Country</Form.Label>
                    <Form.Control
                        className="mb-3"
                        placeholder="Country"
                        {...register("country", { required: "Country is required" })}
                    />
                    {errors.country && <p className="text-danger">{errors.country.message}</p>}
                    <Form.Label>City</Form.Label>
                    <Form.Control
                        className="mb-3"
                        placeholder="City"
                        {...register("city")}
                    />
                    <Form.Label>Start date</Form.Label>
                    <Form.Control
                        className="mb-3"
                        type="date"
                        {...register("startDate", { required: "Start date is required" })}
                    />
                    {errors.startDate && <p className="text-danger">{errors.startDate.message}</p>}
                    <Form.Label>End date</Form.Label>
                    <Form.Control
                        className="mb-3"
                        type="date"
                        {...register("endDate", {
                            required: "End date is required",
                            validate: value => value >= getValues("startDate") || "End date must be after start date"
                        })}
                    />
                    {errors.endDate && <p className="text-danger">{errors.endDate.message}</p>}
                    {serverError && <p className="text-danger">{serverError}</p>}
                    <button type="submit" className="btn btn-primary w-100">Save</button>
                </Form>
            </Modal.Body>
        </Modal>
    )

}

export default TripModal;