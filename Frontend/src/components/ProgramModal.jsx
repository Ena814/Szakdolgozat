import { useForm } from "react-hook-form";
import {
    createProgram,
    getPrograms,
    updateProgram,
} from "../api/programApi.js";
import { useEffect, useState } from "react";
import { Form, FormLabel, Modal } from "react-bootstrap";
import { useShowToast } from "../context/ToastContext.jsx";

function ProgramModal({ show, onHide, program, tripId, dayId, onSuccess }) {
    const { showToast } = useShowToast();

    const {
        register,
        handleSubmit,
        reset,
        formState: { errors },
        getValues,
    } = useForm({
        defaultValues: {
            title: program?.title,
            location: program?.location,
            startTime: program?.startTime,
            endTime: program?.endTime,
            note: program?.note,
        },
    });

    const handleAddProgram = (data) => {
        createProgram(tripId, dayId, data).then(() => {
            onHide();
            reset();
            onSuccess();
            showToast("Program successfully saved!");
        });
    };

    const handleEditProgram = (data) => {
        updateProgram(tripId, dayId, program.id, data).then(() => {
            onHide();
            reset();
            onSuccess();
            showToast("Program successfully updated!");
        });
    };

    useEffect(() => {
        if (program) {
            reset({
                title: program.title,
                location: program.location,
                startTime: program.startTime,
                endTime: program.endTime,
                note: program.note,
            });
        } else {
            reset({
                title: "",
                location: "",
                startTime: "",
                endTime: "",
                note: "",
            });
        }
    }, [program]);

    return (
        <Modal show={show} onHide={onHide}>
            <Modal.Header closeButton>
                <Modal.Title>{program ? "Edit program" : "Add program"}</Modal.Title>
            </Modal.Header>
            <Modal.Body>
                <Form
                    onSubmit={handleSubmit(
                        program ? handleEditProgram : handleAddProgram
                    )}
                >
                    <Form.Label htmlFor="title">Title</Form.Label>
                    <Form.Control
                        id="title"
                        className="mb-1"
                        placeholder="Title"
                        {...register("title", { required: "Title is required" })}
                    />
                    {errors.title && (
                        <p className="text-danger mb-2">{errors.title.message}</p>
                    )}

                    <Form.Label htmlFor="location">Location</Form.Label>
                    <Form.Control
                        id="location"
                        className="mb-3"
                        placeholder="Location"
                        {...register("location")}
                    />

                    <Form.Label htmlFor="startTime">Start time</Form.Label>
                    <Form.Control
                        id="startTime"
                        className="mb-1"
                        type="time"
                        {...register("startTime", {})}
                    />

                    <Form.Label htmlFor="endTime">End time</Form.Label>
                    <Form.Control
                        id="endTime"
                        className="mb-1"
                        type="time"
                        {...register("endTime", {
                            validate: (value) =>
                                !value ||
                                !getValues("startTime") ||
                                value >= getValues("startTime") ||
                                "End time must be after start time",
                        })}
                    />
                    {errors.endTime && (
                        <p className="text-danger mb-2">{errors.endTime.message}</p>
                    )}

                    <Form.Label htmlFor="note">Note</Form.Label>
                    <Form.Control
                        id="note"
                        className="mb-3"
                        placeholder="Note"
                        {...register("note")}
                    />
                    <button className="btn btn-primary w-100" type="submit">
                        Save
                    </button>
                </Form>
            </Modal.Body>
        </Modal>
    );
}

export default ProgramModal;