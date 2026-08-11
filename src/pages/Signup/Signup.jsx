import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";

import {
    FaCoins,
    FaUser,
    FaEnvelope,
    FaPhone,
    FaLock,
    FaCheckCircle,
    FaArrowLeft
} from "react-icons/fa";

import "./Signup.css";

function Signup() {

    const navigate = useNavigate();

    const [fullName, setFullName] = useState("");
    const [email, setEmail] = useState("");
    const [phone, setPhone] = useState("");
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");

    const [message, setMessage] = useState("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);


    const handleSignup = async (e) => {

        e.preventDefault();

        setMessage("");
        setError("");


        /* ===============================
           REQUIRED FIELD VALIDATION
        =============================== */

        if (
            !fullName.trim() ||
            !email.trim() ||
            !phone.trim() ||
            !password.trim() ||
            !confirmPassword.trim()
        ) {

            setError("Please fill in all fields.");
            return;
        }


        /* ===============================
           PASSWORD MATCH
        =============================== */

        if (password !== confirmPassword) {

            setError("Passwords do not match.");
            return;
        }


        try {

            setLoading(true);


            const userData = {

                fullName: fullName.trim(),

                email: email.trim(),

                phone: phone.trim(),

                password: password

            };


            /* ===============================
               SPRING BOOT API
            =============================== */

            const response = await axios.post(
                "http://localhost:8080/api/users/register",
                userData
            );


            console.log("Signup response:", response.data);


            /* ===============================
               SUCCESS
            =============================== */

            setMessage(
                "Account created successfully!"
            );


            /* Clear form */

            setFullName("");
            setEmail("");
            setPhone("");
            setPassword("");
            setConfirmPassword("");


            /* Go to login after 2 seconds */

            setTimeout(() => {

                navigate("/login");

            }, 2000);


        } catch (err) {

            console.error("Signup error:", err);


            if (err.response) {

                setError(
                    err.response.data?.message ||
                    "Unable to create account."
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

        <div className="signup-page">


            {/* =====================================
                BACKGROUND 3D ORBS
            ===================================== */}

            <div className="signup-orb signup-orb-one"></div>

            <div className="signup-orb signup-orb-two"></div>


            {/* =====================================
                NAVBAR
            ===================================== */}

            <nav className="signup-navbar">

                <Link
                    to="/"
                    className="signup-logo"
                >

                    <div className="signup-logo-icon">

                        <FaCoins />

                    </div>


                    <div className="signup-logo-text">

                        <span>LOAN</span>

                        <span>WISE</span>

                    </div>

                </Link>


                <Link
                    to="/login"
                    className="signup-back"
                >

                    <FaArrowLeft />

                    Back to Login

                </Link>

            </nav>


            {/* =====================================
                MAIN
            ===================================== */}

            <main className="signup-main">


                {/* =====================================
                    LEFT SIDE
                ===================================== */}

                <section className="signup-intro">

                    <span className="signup-label">
                        LOANWISE ACCOUNT
                    </span>


                    <h1>

                        Start your

                        <span>
                            financial journey.
                        </span>

                    </h1>


                    <p>

                        Create your LoanWise account and
                        manage your loan calculations
                        easily from one place.

                    </p>


                    <div className="signup-feature">

                        <div className="signup-feature-icon">

                            <FaCheckCircle />

                        </div>

                        <div>

                            <strong>
                                Simple & Secure
                            </strong>

                            <span>
                                Your account details are securely
                                stored in our database.
                            </span>

                        </div>

                    </div>


                    <div className="signup-feature">

                        <div className="signup-feature-icon">

                            <FaCheckCircle />

                        </div>

                        <div>

                            <strong>
                                Personalized Dashboard
                            </strong>

                            <span>
                                Access your LoanWise dashboard
                                after creating your account.
                            </span>

                        </div>

                    </div>

                </section>


                {/* =====================================
                    SIGNUP CARD
                ===================================== */}

                <section className="signup-card">


                    <div className="signup-card-top">

                        <div>

                            <span>
                                CREATE ACCOUNT
                            </span>

                            <h2>
                                Join LoanWise
                            </h2>

                            <p>
                                Enter your details below
                            </p>

                        </div>


                        <div className="signup-card-icon">

                            <FaUser />

                        </div>

                    </div>


                    {/* =================================
                        SUCCESS MESSAGE
                    ================================= */}

                    {message && (

                        <div className="signup-success">

                            <FaCheckCircle />

                            {message}

                        </div>

                    )}


                    {/* =================================
                        ERROR MESSAGE
                    ================================= */}

                    {error && (

                        <div className="signup-error">

                            {error}

                        </div>

                    )}


                    <form onSubmit={handleSignup}>


                        {/* FULL NAME */}

                        <div className="signup-input-group">

                            <label>
                                Full Name
                            </label>

                            <div className="signup-input">

                                <FaUser />

                                <input
                                    type="text"
                                    placeholder="Enter your full name"
                                    value={fullName}
                                    onChange={(e) =>
                                        setFullName(e.target.value)
                                    }
                                />

                            </div>

                        </div>


                        {/* EMAIL */}

                        <div className="signup-input-group">

                            <label>
                                Email Address
                            </label>

                            <div className="signup-input">

                                <FaEnvelope />

                                <input
                                    type="email"
                                    placeholder="Enter your email"
                                    value={email}
                                    onChange={(e) =>
                                        setEmail(e.target.value)
                                    }
                                />

                            </div>

                        </div>


                        {/* PHONE */}

                        <div className="signup-input-group">

                            <label>
                                Phone Number
                            </label>

                            <div className="signup-input">

                                <FaPhone />

                                <input
                                    type="tel"
                                    placeholder="Enter your phone number"
                                    value={phone}
                                    onChange={(e) =>
                                        setPhone(e.target.value)
                                    }
                                />

                            </div>

                        </div>


                        {/* PASSWORD */}

                        <div className="signup-input-group">

                            <label>
                                Password
                            </label>

                            <div className="signup-input">

                                <FaLock />

                                <input
                                    type="password"
                                    placeholder="Create a password"
                                    value={password}
                                    onChange={(e) =>
                                        setPassword(e.target.value)
                                    }
                                />

                            </div>

                        </div>


                        {/* CONFIRM PASSWORD */}

                        <div className="signup-input-group">

                            <label>
                                Confirm Password
                            </label>

                            <div className="signup-input">

                                <FaLock />

                                <input
                                    type="password"
                                    placeholder="Confirm your password"
                                    value={confirmPassword}
                                    onChange={(e) =>
                                        setConfirmPassword(e.target.value)
                                    }
                                />

                            </div>

                        </div>


                        {/* SUBMIT */}

                        <button
                            type="submit"
                            className="signup-button"
                            disabled={loading}
                        >

                            {loading ? (

                                <>
                                    Creating Account...
                                </>

                            ) : (

                                <>
                                    <FaCheckCircle />

                                    Create Account

                                </>

                            )}

                        </button>

                    </form>


                    {/* LOGIN */}

                    <div className="signup-login">

                        Already have an account?

                        <Link to="/login">
                            Login
                        </Link>

                    </div>


                </section>

            </main>

        </div>
    );
}

export default Signup;

