import "../styles/Sidebar.css";
import { NavLink } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";
import { OverlayTrigger, Tooltip } from "react-bootstrap";

function Sidebar() {
    const { logout } = useAuth();

    return (
        <div className="sidebar d-flex flex-column justify-content-between vh-100">
            <div className="text-center mb-5">
                <div className="text-center mt-2 mb-3 fs-2">
                    <OverlayTrigger
                        placement="right"
                        overlay={<Tooltip>Dashboard</Tooltip>}
                    >
                        <NavLink className=" dashboard-icon px-2" to="/dashboard">
                            <i className="bi bi-globe-americas fs-2"></i>
                        </NavLink>
                    </OverlayTrigger>
                </div>

                <div className="text-center mb-4">
                    <OverlayTrigger placement="right" overlay={<Tooltip>Trips</Tooltip>}>
                        <NavLink className=" p-2" to="/trips">
                            <i className="bi bi-calendar2-date fs-5"></i>
                        </NavLink>
                    </OverlayTrigger>
                </div>

                <div className="text-center mb-4">
                    <OverlayTrigger
                        placement="right"
                        overlay={<Tooltip>Expenses</Tooltip>}
                    >
                        <NavLink className=" p-2" to="/expense">
                            <i className="bi bi-piggy-bank fs-5"></i>
                        </NavLink>
                    </OverlayTrigger>
                </div>
                <div className="text-center mb-4">
                    <OverlayTrigger
                        placement="right"
                        overlay={<Tooltip>Statistics</Tooltip>}
                    >
                        <NavLink className=" p-2" to="/stat">
                            <i className="bi bi-bar-chart fs-5"></i>
                        </NavLink>
                    </OverlayTrigger>
                </div>
            </div>
            <div>
                <div className="text-center mb-3">
                    <div className="text-center">
                        <OverlayTrigger
                            placement="right"
                            overlay={<Tooltip>Log out</Tooltip>}
                        >
                            <button className="btn btn-primary" onClick={() => logout()}>
                                <i className="bi bi-box-arrow-right pb-2 fs-3"></i>
                            </button>
                        </OverlayTrigger>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Sidebar;