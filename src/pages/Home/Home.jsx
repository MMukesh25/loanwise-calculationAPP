import Navbar from "../../components/Navbar/Navbar";
import Footer from "../../components/Footer/Footer";

import {
    FaArrowRight,
    FaCalculator,
    FaChartLine,
    FaShieldAlt,
    FaRupeeSign
} from "react-icons/fa";

import { Link } from "react-router-dom";

import "./Home.css";


function Home() {

    return (

        <div className="home-page">

            {/* ================================
                NAVBAR
            ================================= */}

            <Navbar />


            {/* ================================
                HERO SECTION
            ================================= */}

            <main className="hero-section">


                {/* =================================
                    LEFT CONTENT
                ================================= */}

                <div className="hero-content">


                    <div className="hero-badge">

                        <FaChartLine />

                        Smart Financial Planning

                    </div>


                    <h1>

                        Plan Your Loan.

                        <span>
                            Own Your Future.
                        </span>

                    </h1>


                    <p>

                        Calculate your EMI, understand your
                        repayment, and make smarter borrowing
                        decisions with ease.

                    </p>


                    {/* BUTTONS */}

                    <div className="hero-buttons">


                        <Link
                            to="/login"
                            className="hero-primary-btn"
                        >

                            Calculate Your EMI

                            <FaArrowRight />

                        </Link>


                        <Link
                            to="/login"
                            className="hero-secondary-btn"
                        >

                            <FaCalculator />

                            Get Started

                        </Link>


                    </div>


                    {/* TRUST */}

                    <div className="hero-trust">


                        <div>

                            <FaShieldAlt />

                            Secure & Reliable

                        </div>


                        <div>

                            <FaRupeeSign />

                            Built for Smart Borrowing

                        </div>


                    </div>

                </div>


                {/* =================================
                    RIGHT 3D VISUAL
                ================================= */}

                <div className="hero-visual">


                    {/* BACK CARD */}

                    <div className="floating-card card-back">

                        <div className="back-card-line"></div>

                        <div className="back-card-line short"></div>

                        <div className="back-card-circle"></div>

                    </div>


                    {/* MAIN CARD */}

                    <div className="floating-card card-main">


                        {/* CARD TOP */}

                        <div className="card-top">

                            <span>
                                MONTHLY EMI
                            </span>

                            <FaCalculator />

                        </div>


                        {/* EMI */}

                        <div className="emi-display">

                            ₹24,850

                        </div>


                        <div className="card-caption">

                            Estimated monthly repayment

                        </div>


                        <div className="card-divider"></div>


                        {/* DETAILS */}

                        <div className="card-details">


                            <div>

                                <span>
                                    Loan Amount
                                </span>

                                <strong>
                                    ₹10,00,000
                                </strong>

                            </div>


                            <div>

                                <span>
                                    Interest
                                </span>

                                <strong>
                                    8.5%
                                </strong>

                            </div>


                            <div>

                                <span>
                                    Tenure
                                </span>

                                <strong>
                                    5 Years
                                </strong>

                            </div>


                        </div>


                        {/* PROGRESS */}

                        <div className="card-progress">


                            <div className="progress-label">

                                <span>
                                    Repayment Progress
                                </span>

                                <span>
                                    68%
                                </span>

                            </div>


                            <div className="progress-track">

                                <div className="progress-fill"></div>

                            </div>


                        </div>


                        {/* CARD FOOTER */}

                        <div className="card-footer">

                            <span>
                                LOANWISE
                            </span>

                            <FaShieldAlt />

                        </div>

                    </div>


                    {/* FLOATING CIRCLES */}

                    <div className="floating-circle circle-one">

                        <FaRupeeSign />

                    </div>


                    <div className="floating-circle circle-two">

                        <FaChartLine />

                    </div>


                    <div className="floating-circle circle-three">

                        <FaCalculator />

                    </div>


                    {/* DECORATIVE DOTS */}

                    <div className="visual-dots dots-one"></div>

                    <div className="visual-dots dots-two"></div>


                </div>

            </main>


            {/* =================================
                FOOTER
            ================================= */}

            <Footer />

        </div>
    );
}


export default Home;

