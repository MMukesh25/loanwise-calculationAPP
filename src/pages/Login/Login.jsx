import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";

import {
    FaArrowLeft,
    FaEnvelope,
    FaLock,
    FaEye,
    FaEyeSlash,
    FaArrowRight,
    FaCoins
} from "react-icons/fa";

import "./Login.css";

function Login() {

    const navigate = useNavigate();

    const [showPassword, setShowPassword] = useState(false);

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);


    const handleLogin = async (event) => {

        event.preventDefault();

        setError("");


        // ==============================
        // REQUIRED FIELD VALIDATION
        // ==============================

        if (!email.trim() || !password.trim()) {

            setError("Please enter email and password.");

            return;
        }


        try {

            setLoading(true);


            // ==============================
            // LOGIN API
            // ==============================

            const response = await axios.post(
                "http://localhost:8080/api/users/login",
                {
                    email: email.trim(),
                    password: password
                }
            );


            console.log(
                "Login response:",
                response.data
            );


            // ==============================
            // SAVE USER INFORMATION
            // ==============================

            localStorage.setItem(
                "loanwiseUser",
                JSON.stringify(response.data)
            );


            // ==============================
            // GO TO DASHBOARD
            // ==============================

            navigate("/dashboard");


        } catch (err) {

            console.error(
                "Login error:",
                err
            );


            if (err.response) {

                setError(
                    err.response.data?.message ||
                    "Invalid email or password."
                );

            } else {

                setError(
                    "Unable to connect to the server."
                );

            }

        } finally {

            setLoading(false);

        }

    };


    return (

        <div className="login-page">


            {/* BACK TO HOME */}

            <Link
                to="/"
                className="login-back"
            >

                <FaArrowLeft />

                Back to Home

            </Link>


            {/* LOGIN CONTAINER */}

            <div className="login-container">


                {/* LEFT SECTION */}

                <div className="login-brand">

                    <div className="login-brand-icon">

                        <FaCoins />

                    </div>


                    <span className="login-brand-name">

                        LOAN<span>WISE</span>

                    </span>


                    <h1>

                        Smart borrowing

                        <span>
                            starts here.
                        </span>

                    </h1>


                    <p>

                        Sign in to access your
                        personalized loan calculator
                        and make smarter financial
                        decisions.

                    </p>

                </div>


                {/* RIGHT SECTION */}

                <div className="login-card">


                    <div className="login-card-header">

                        <span className="login-small-title">

                            WELCOME BACK

                        </span>


                        <h2>

                            Sign in to your account

                        </h2>


                        <p>

                            Enter your details to continue.

                        </p>

                    </div>


                    {/* ERROR MESSAGE */}

                    {error && (

                        <div
                            style={{
                                marginBottom: "20px",
                                padding: "12px 15px",
                                borderRadius: "10px",
                                background: "#fff0f0",
                                border: "1px solid #f0b5b5",
                                color: "#c0392b",
                                fontSize: "12px",
                                fontWeight: "600"
                            }}
                        >

                            {error}

                        </div>

                    )}


                    <form onSubmit={handleLogin}>


                        {/* EMAIL */}

                        <div className="login-input-group">

                            <label>
                                Email Address
                            </label>


                            <div className="login-input-wrapper">

                                <FaEnvelope />


                                <input
                                    type="email"
                                    placeholder="Enter your email"
                                    value={email}
                                    onChange={(e) =>
                                        setEmail(
                                            e.target.value
                                        )
                                    }
                                />

                            </div>

                        </div>


                        {/* PASSWORD */}

                        <div className="login-input-group">

                            <label>
                                Password
                            </label>


                            <div className="login-input-wrapper">

                                <FaLock />


                                <input
                                    type={
                                        showPassword
                                            ? "text"
                                            : "password"
                                    }
                                    placeholder="Enter your password"
                                    value={password}
                                    onChange={(e) =>
                                        setPassword(
                                            e.target.value
                                        )
                                    }
                                />


                                <button
                                    type="button"
                                    className="password-toggle"
                                    onClick={() =>
                                        setShowPassword(
                                            !showPassword
                                        )
                                    }
                                >

                                    {showPassword
                                        ? <FaEyeSlash />
                                        : <FaEye />
                                    }

                                </button>

                            </div>

                        </div>


                        {/* LOGIN BUTTON */}

                        <button
                            type="submit"
                            className="login-submit"
                            disabled={loading}
                        >

                            {loading
                                ? "Signing In..."
                                : "Sign In"
                            }

                            {!loading && (
                                <FaArrowRight />
                            )}

                        </button>

                    </form>


                    {/* REGISTER */}

                    <div className="login-register">

                        <span>
                            Don't have an account?
                        </span>


                        <Link
                            to="/signup"
                            className="create-account-button"
                        >

                            Create Account

                            <FaArrowRight />

                        </Link>

                    </div>


                </div>

            </div>

        </div>

    );
}

export default Login;
