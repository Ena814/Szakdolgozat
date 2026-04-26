import { useForm } from "react-hook-form";
import { Form, Button } from "react-bootstrap";
import { login } from "../api/authApi.js";
import { useAuth } from "../context/AuthContext.jsx";
import { useNavigate } from "react-router-dom";
import "../styles/AuthPanel.css";
import { useState } from "react";
import LeftPanel from "../components/LeftPanel.jsx";

function LoginPage() {
    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm();
    const { saveToken } = useAuth();
    const navigate = useNavigate();
    const [showPassword, setShowPassword] = useState(false);
    const [serverError, setServerError] = useState(false);
    const handleLogin = (data) => {
        login(data.username, data.password)
            .then((response) => {
                saveToken(response.data.token);
                navigate("/dashboard");
            })
            .catch((error) => setServerError(error.response.data));
    };

    return (
        <div className="d-flex vh-100">
            <LeftPanel />
            <div className="d-flex justify-content-center align-items-center flex-fill login-right">
                <div className="form-container">
                    <h4>Log in</h4>
                    <p className="text-muted mb-4">Welcome back!</p>
                    <Form onSubmit={handleSubmit(handleLogin)}>
                        <label className="mb-1" htmlFor="username">
                            Username
                        </label>
                        <Form.Control
                            id="username"
                            placeholder="Username"
                            aria-label="Username"
                            {...register("username", { required: "Username is required" })}
                            className="mb-3"
                        />
                        {errors.username && (
                            <p className="text-danger">{errors.username.message}</p>
                        )}

                        <label className="mb-1" htmlFor="password">
                            Password
                        </label>
                        <div className="password-wrapper mb-3">
                            <Form.Control
                                id="password"
                                placeholder="Password"
                                aria-label="Password"
                                type={showPassword ? "text" : "password"}
                                {...register("password", { required: "Password is required" })}
                            />
                            <i
                                className={`bi ${
                                    showPassword ? "bi-eye-slash-fill" : "bi-eye-fill"
                                } password-eye`}
                                onClick={() => setShowPassword(!showPassword)}
                            ></i>
                        </div>
                        {errors.password && (
                            <p className="text-danger">{errors.password.message}</p>
                        )}
                        {serverError && <p className="text-danger">{serverError}</p>}
                        <Button type="submit" className="w-100">
                            Sign in
                        </Button>
                    </Form>
                    <p className="text-center mt-3">
                        Don't have an account? <a href="/register">Sign up</a>
                    </p>
                </div>
            </div>
        </div>
    );
}

export default LoginPage;