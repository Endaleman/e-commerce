import React, { useContext, useState } from "react";
import { useForm } from "react-hook-form";
import AuthContext from "../context/Authcontext";
import "../App.css";

export default function Auth() {
    const [mode, setMode] = useState("SignUp");

    const { signUp, login, user } = useContext(AuthContext);

    const {
        register,
        handleSubmit,
        reset,
        formState: { errors },
    } = useForm();

    const onSubmit = (data) => {
        let result;

        if (mode === "SignUp") {
            result = signUp(data.email, data.password);
        } else {
            result = login(data.email, data.password);
        }

        if (result.success) {
            alert(
                mode === "SignUp"
                    ? "Registration Successful!"
                    : "Login Successful!"
            );

            reset();
        } else {
            alert(result.error);
        }
    };

    return (
        <div className="page">
            <div className="container">
                <div className="auth-container">

                    {user && (
                        <p className="logged-user">
                            Logged in as <b>{user.email}</b>
                        </p>
                    )}

                    <h2 className="auth-title">
                        {mode === "SignUp"
                            ? "Create Account"
                            : "Login"}
                    </h2>

                    <form
                        className="auth-form"
                        onSubmit={handleSubmit(onSubmit)}
                    >
                        <div className="form-group">
                            <label>Email</label>

                            <input
                                className="form-input"
                                type="email"
                                placeholder="Enter email"
                                {...register("email", {
                                    required: "Email is required",
                                    pattern: {
                                        value:
                                            /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                                        message:
                                            "Enter a valid email",
                                    },
                                })}
                            />

                            {errors.email && (
                                <p className="error">
                                    {errors.email.message}
                                </p>
                            )}
                        </div>

                        <div className="form-group">
                            <label>Password</label>

                            <input
                                className="form-input"
                                type="password"
                                placeholder="Enter password"
                                {...register("password", {
                                    required:
                                        "Password is required",
                                    minLength: {
                                        value: 6,
                                        message:
                                            "Password must be at least 6 characters",
                                    },
                                })}
                            />

                            {errors.password && (
                                <p className="error">
                                    {errors.password.message}
                                </p>
                            )}
                        </div>

                        <button
                            className="auth-btn"
                            type="submit"
                        >
                            {mode === "SignUp"
                                ? "Sign Up"
                                : "Login"}
                        </button>
                    </form>

                    <div className="auth-switch">
                        {mode === "SignUp" ? (
                            <p>
                                Already have an account?{" "}
                                <span
                                    style={{
                                        color: "blue",
                                        cursor: "pointer",
                                    }}
                                    onClick={() =>
                                        setMode("Login")
                                    }
                                >
                                    Login
                                </span>
                            </p>
                        ) : (
                            <p>
                                Don't have an account?{" "}
                                <span
                                    style={{
                                        color: "blue",
                                        cursor: "pointer",
                                    }}
                                    onClick={() =>
                                        setMode("SignUp")
                                    }
                                >
                                    Sign Up
                                </span>
                            </p>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}