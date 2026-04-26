import "../styles/LeftPanel.css";

function LeftPanel() {
    return (
        <div className="auth-panel d-flex flex-column align-items-center justify-content-center w-50 p-5 gap-3">
            <h1>
                <i className="bi bi-globe-americas text-white"></i>
            </h1>

            <h1 className="mb-0 text-white">Trip organizer</h1>
            <p className="mb-0 text-white">Organize your own trips</p>
        </div>
    );
}

export default LeftPanel;