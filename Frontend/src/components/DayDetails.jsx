import "../styles/DayDetails.css";
import { deleteProgram, updateProgram } from "../api/programApi.js";
import { useState } from "react";
import { useParams } from "react-router-dom";
import ProgramModal from "./ProgramModal.jsx";
import { OverlayTrigger, Tooltip } from "react-bootstrap";

function DayDetails({ selectedDay, selectedDayIndex, fetchDays }) {
    const { id } = useParams();
    const [openModal, setOpenModal] = useState(false);
    const [program, setProgram] = useState(null);
    const [sortAsc, setSortAsc] = useState(true);
    const [selectedForSwap, setSelectedForSwap] = useState(null);

    const sortedPrograms = [...(selectedDay?.programs || [])].sort((a, b) =>
        sortAsc
            ? (a.startTime || "").localeCompare(b.startTime || "")
            : (b.startTime || "").localeCompare(a.startTime || "")
    );

    const handleDeleteProgram = (programItem) => {
        deleteProgram(id, selectedDay.id, programItem.id).then(() => fetchDays());
    };

    const handleSelectForSwap = (programItem) => {
        if (selectedForSwap?.id === programItem.id) {
            setSelectedForSwap(null);
            return;
        }
        if (selectedForSwap) {
            const a = selectedForSwap;
            const b = programItem;
            Promise.all([
                updateProgram(id, selectedDay.id, a.id, {
                    ...a,
                    startTime: b.startTime,
                    endTime: b.endTime,
                    dayId: selectedDay.id,
                }),
                updateProgram(id, selectedDay.id, b.id, {
                    ...b,
                    startTime: a.startTime,
                    endTime: a.endTime,
                    dayId: selectedDay.id,
                }),
            ]).then(() => {
                setSelectedForSwap(null);
                fetchDays();
            });
        } else {
            setSelectedForSwap(programItem);
        }
    };

    return (
        <div className="dayDetails col-8">
            <div className="d-flex row mb-3">
                <div className="col-4 p-2">
                    <p className="fw-semibold fs-4 m-0">
                        Day {selectedDayIndex} · {selectedDay?.date}
                    </p>
                </div>
                <div className="col-4 p-2 d-flex align-items-center">
                    <button
                        className="btn btn-outline-secondary"
                        onClick={() => setSortAsc(!sortAsc)}
                    >
                        {sortAsc ? "↑ Time" : "↓ Time"}
                    </button>
                </div>
                <div className="d-flex col-4 justify-content-end align-items-center p-2">
                    {selectedDay ? (
                        <button
                            className="btn btn-primary fs-6"
                            onClick={() => {
                                setOpenModal(true);
                                setProgram(null);
                            }}
                        >
                            + Add program
                        </button>
                    ) : (
                        <OverlayTrigger
                            placement="left"
                            overlay={<Tooltip>Please select a day first</Tooltip>}
                        >
                            <div>
                                <button className="btn fs-6" disabled>
                                    + Add program
                                </button>
                            </div>
                        </OverlayTrigger>
                    )}
                </div>
            </div>

            <div>
                {selectedForSwap && (
                    <p className="text-muted fst-italic px-3">
                        Click <i className="bi bi-arrow-left-right"></i> on another program
                        to swap with <strong>{selectedForSwap.title}</strong>
                    </p>
                )}
                <div>
                    {selectedDay?.programs.length === 0 && (
                        <p className="text-muted fst-italic">
                            No programs yet, add your first program
                        </p>
                    )}
                    {sortedPrograms.map((programItem, index) => (
                        <div className={`d-flex px-3 mb-3`} key={index}>
                            <div
                                className={`row programListElement col-12 align-items-center ${
                                    selectedForSwap?.id === programItem.id
                                        ? "border border-success"
                                        : ""
                                }`}
                            >
                                <div className="col-7 p-3">
                                    <p className="fw-semibold m-0">{programItem?.title}</p>
                                    <p className="text-muted m-0">
                                        {programItem?.startTime}{" "}
                                        {programItem?.endTime ? `- ${programItem.endTime}` : ""}{" "}
                                        {programItem?.location ? `· ${programItem.location}` : ""}
                                    </p>
                                    <p className="text-muted m-0 fst-italic">
                                        {programItem?.note ? programItem.note : ""}
                                    </p>
                                </div>
                                <div className="col-5 d-flex justify-content-end align-items-center p-2 gap-2">
                                    <button
                                        className={`btn btn-sm ${
                                            selectedForSwap?.id === programItem.id
                                                ? "btn-primary"
                                                : "btn-outline-secondary"
                                        }`}
                                        onClick={() => handleSelectForSwap(programItem)}
                                    >
                                        <i className="bi bi-arrow-left-right"></i>
                                    </button>
                                    <button
                                        className="btn btn-outline-success"
                                        onClick={() => {
                                            setOpenModal(true);
                                            setProgram(programItem);
                                        }}
                                    >
                                        Edit
                                    </button>
                                    <button
                                        className="btn btn-outline-danger"
                                        onClick={() => {
                                            const confirmBox = window.confirm(
                                                "Are you sure you want to delete this program?"
                                            );
                                            if (confirmBox) handleDeleteProgram(programItem);
                                        }}
                                    >
                                        Delete
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
            <ProgramModal
                onSuccess={fetchDays}
                show={openModal}
                onHide={() => setOpenModal(false)}
                tripId={id}
                dayId={selectedDay?.id}
                program={program}
            />
        </div>
    );
}

export default DayDetails;