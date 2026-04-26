import { Routes, Route, Navigate } from "react-router-dom";
import "bootstrap-icons/font/bootstrap-icons.css";

import { AuthProvider, useAuth } from "./context/AuthContext.jsx";
import Dashboard from "./routes/Dashboard.jsx";
import LoginPage from "./routes/LoginPage.jsx";
import RegisterPage from "./routes/RegisterPage.jsx";
import TripPage from "./routes/TripPage.jsx";
import { TripProvider } from "./context/TripContext.jsx";
import TripDetailsPage from "./routes/TripDetailsPage.jsx";
import ExpensePage from "./routes/ExpensePage.jsx";
import StatPage from "./routes/StatPage.jsx";
import { ShowToastProvider } from "./context/ToastContext.jsx";

import { Toast, ToastContainer } from "react-bootstrap";
import { useShowToast } from "./context/ToastContext.jsx";

function ToastDisplay() {
    const { toast, hideToast } = useShowToast();
    return (
        <ToastContainer position="bottom-end" className="p-3">
            <Toast
                show={toast.show}
                bg={toast.type}
                delay={3000}
                autohide
                onClose={hideToast}
            >
                <Toast.Body className="text-white">{toast.message}</Toast.Body>
            </Toast>
        </ToastContainer>
    );
}

function AppRoutes() {
    const { token } = useAuth();
    return (
        <Routes>
            <Route path="/login" element={<LoginPage />} />
            <Route path="/register" element={<RegisterPage />} />
            <Route
                path="/dashboard"
                element={token ? <Dashboard /> : <Navigate to="/login" />}
            />
            <Route
                path="/trips"
                element={token ? <TripPage /> : <Navigate to="/login" />}
            />
            <Route
                path={"/trips/:id"}
                element={token ? <TripDetailsPage /> : <Navigate to="/login" />}
            />
            <Route
                path={"/expense"}
                element={token ? <ExpensePage /> : <Navigate to="/login" />}
            />
            <Route
                path={"/stat"}
                element={token ? <StatPage /> : <Navigate to="/login" />}
            />
            <Route
                path="*"
                element={<Navigate to={token ? "/dashboard" : "/login"} />}
            />
        </Routes>
    );
}

function App() {
    return (
        <AuthProvider>
            <TripProvider>
                <ShowToastProvider>
                    <AppRoutes />
                    <ToastDisplay />
                </ShowToastProvider>
            </TripProvider>
        </AuthProvider>
    );
}

export default App;