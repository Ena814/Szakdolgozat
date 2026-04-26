import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import { registerUser } from "../api/authApi.js";
import { Button, Form, FormControl } from "react-bootstrap";
import { useState } from "react";
import LeftPanel from "../components/LeftPanel.jsx";
import "../styles/AuthPanel.css";

function RegisterPage() {
    const {
        register,
        handleSubmit,
        formState: { errors },
        watch,
    } = useForm();
    const [serverError, setServerError] = useState(null);
    const [showPassword, setShowPassword] = useState(false);

    const navigate = useNavigate();

    const handleRegisterUser = (data) => {
        registerUser(data.username, data.email, data.password, data.confirmPassword)
            .then((response) => {
                navigate("/login");
            })
            .catch((error) => {
                console.log(error);
                setServerError(error.response.data.message);
            });
    };
    return (
        <div className="d-flex vh-100">
            <LeftPanel />
            <div className="d-flex justify-content-center align-items-center flex-fill login-right">
                <div className="form-container ">
                    <h4>Register</h4>
                    <p className="text-muted">Please enter your details and sign up!</p>
                    <Form onSubmit={handleSubmit(handleRegisterUser)}>
                        <label className="mb-1" htmlFor="username">
                            Username
                        </label>
                        <FormControl
                            placeholder="Username"
                            aria-label="Username"
                            {...register("username", { required: "Username is required" })}
                            className="mb-3"
                        ></FormControl>
                        {errors.username && (
                            <p className="text-danger">{errors.username.message}</p>
                        )}

                        <label className="mb-1" htmlFor="email">
                            Email
                        </label>

                        <FormControl
                            placeholder="example@example.com"
                            aria-label="Email"
                            {...register("email", {
                                required: "Email is required",
                                pattern: {
                                    value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                                    message: "Invalid email format",
                                },
                            })}
                            className="mb-3"
                        ></FormControl>
                        {errors.email && (
                            <p className="text-danger">{errors.email.message}</p>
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
                                {...register("password", {
                                    required: "Password is required",
                                    minLength: {
                                        value: 8,
                                        message: "Password must be at least 8 characters",
                                    },
                                    maxLength: {
                                        value: 30,
                                        message: "Password must be at most 30 characters",
                                    },
                                })}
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

                        <label className="mb-1" htmlFor="confirmPassword">
                            Confirm your password
                        </label>

                        <div className="password-wrapper mb-3">
                            <Form.Control
                                id="confirmPassword"
                                placeholder="Confirm password"
                                aria-label="Confirm password"
                                type={showPassword ? "text" : "password"}
                                {...register("confirmPassword", {
                                    required: "Password confirmation is required",
                                    validate: (value) =>
                                        value === watch("password") || "Passwords do not match",
                                })}
                            />
                            <i
                                className={`bi ${
                                    showPassword ? "bi-eye-slash-fill" : "bi-eye-fill"
                                } password-eye`}
                                onClick={() => setShowPassword(!showPassword)}
                            ></i>
                        </div>

                        {errors.confirmPassword && (
                            <p className="text-danger">{errors.confirmPassword.message}</p>
                        )}

                        {serverError && <p className="text-danger">{serverError}</p>}

                        <div>
                            <Button
                                variant="primary"
                                type={"submit"}
                                className="w-100 mt-2 mb-2"
                            >
                                Register
                            </Button>
                        </div>
                        <p className="text-center">
                            Already have an account? <a href="/login">Log in</a>
                        </p>
                    </Form>
                </div>
            </div>
        </div>
    );
}

export default RegisterPage;