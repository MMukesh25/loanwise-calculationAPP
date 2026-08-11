import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import {
    FaCoins,
    FaSignOutAlt,
    FaCalculator,
    FaRupeeSign,
    FaPercent,
    FaCalendarAlt,
    FaClock,
    FaShieldAlt
} from "react-icons/fa";

import "./Dashboard.css";


function Dashboard() {

    /* =========================================
       INPUT STATES
    ========================================= */

    const [loanAmount, setLoanAmount] = useState("");
    const [interestRate, setInterestRate] = useState("");
    const [loanTenure, setLoanTenure] = useState("");

    const [tenureType, setTenureType] = useState("years");


    /* =========================================
       RESULT STATES
    ========================================= */

    const [emi, setEmi] = useState(0);
    const [totalInterest, setTotalInterest] = useState(0);
    const [totalPayment, setTotalPayment] = useState(0);


    /* =========================================
       ANIMATED RESULT STATES
    ========================================= */

    const [animatedEmi, setAnimatedEmi] = useState(0);
    const [animatedInterest, setAnimatedInterest] = useState(0);
    const [animatedPayment, setAnimatedPayment] = useState(0);


    /* =========================================
       ANIMATE NUMBERS
    ========================================= */

    useEffect(() => {

        const duration = 900;
        const steps = 45;

        const animateValue = (start, end, setter) => {

            const difference = end - start;

            if (difference === 0) {
                setter(end);
                return null;
            }

            let step = 0;

            const timer = setInterval(() => {

                step++;

                const progress = step / steps;

                const easedProgress =
                    1 - Math.pow(1 - progress, 3);

                const value =
                    start +
                    difference *
                    easedProgress;

                setter(value);

                if (step >= steps) {

                    setter(end);

                    clearInterval(timer);
                }

            }, duration / steps);

            return timer;
        };


        const emiTimer = animateValue(
            animatedEmi,
            emi,
            setAnimatedEmi
        );

        const interestTimer = animateValue(
            animatedInterest,
            totalInterest,
            setAnimatedInterest
        );

        const paymentTimer = animateValue(
            animatedPayment,
            totalPayment,
            setAnimatedPayment
        );


        return () => {

            if (emiTimer) {
                clearInterval(emiTimer);
            }

            if (interestTimer) {
                clearInterval(interestTimer);
            }

            if (paymentTimer) {
                clearInterval(paymentTimer);
            }

        };

    }, [
        emi,
        totalInterest,
        totalPayment
    ]);


    /* =========================================
       CHANGE TENURE TYPE
    ========================================= */

    const changeTenureType = (type) => {

        setTenureType(type);

        /*
         * Clear old result when changing
         * Years / Months / Days.
         */

        setEmi(0);
        setTotalInterest(0);
        setTotalPayment(0);

    };


    /* =========================================
       CALCULATE EMI
    ========================================= */

    const calculateEMI = () => {

        const principal = Number(loanAmount);
        const annualRate = Number(interestRate);
        const duration = Number(loanTenure);


        /* VALIDATION */

        if (
            !Number.isFinite(principal) ||
            principal <= 0
        ) {

            alert("Please enter a valid loan amount.");

            return;
        }


        if (
            !Number.isFinite(annualRate) ||
            annualRate < 0
        ) {

            alert("Please enter a valid interest rate.");

            return;
        }


        if (
            !Number.isFinite(duration) ||
            duration <= 0
        ) {

            alert(
                `Please enter a valid duration in ${tenureType}.`
            );

            return;
        }


        let calculatedPayment = 0;
        let total = 0;


        /* =====================================
           YEARS
        ===================================== */

        if (tenureType === "years") {

            const months = duration * 12;

            const monthlyRate =
                annualRate / 12 / 100;


            if (monthlyRate === 0) {

                calculatedPayment =
                    principal / months;

            } else {

                const factor =
                    Math.pow(
                        1 + monthlyRate,
                        months
                    );

                calculatedPayment =
                    principal *
                    monthlyRate *
                    factor /
                    (factor - 1);
            }


            total =
                calculatedPayment * months;
        }


        /* =====================================
           MONTHS
        ===================================== */

        else if (tenureType === "months") {

            const months = duration;

            const monthlyRate =
                annualRate / 12 / 100;


            if (monthlyRate === 0) {

                calculatedPayment =
                    principal / months;

            } else {

                const factor =
                    Math.pow(
                        1 + monthlyRate,
                        months
                    );

                calculatedPayment =
                    principal *
                    monthlyRate *
                    factor /
                    (factor - 1);
            }


            total =
                calculatedPayment * months;
        }


        /* =====================================
           DAYS
        ===================================== */

        else if (tenureType === "days") {

            const days = duration;

            const dailyRate =
                annualRate / 365 / 100;


            let dailyPayment;


            if (dailyRate === 0) {

                dailyPayment =
                    principal / days;

            } else {

                const factor =
                    Math.pow(
                        1 + dailyRate,
                        days
                    );

                dailyPayment =
                    principal *
                    dailyRate *
                    factor /
                    (factor - 1);
            }


            /*
             * Daily payment converted to
             * approximate 30-day equivalent.
             */

            calculatedPayment =
                dailyPayment * 30;


            /*
             * Actual total repayment.
             */

            total =
                dailyPayment * days;
        }


        const interest =
            total - principal;


        /* =====================================
           UPDATE RESULTS
        ===================================== */

        setEmi(calculatedPayment);

        setTotalPayment(total);

        setTotalInterest(
            Math.max(0, interest)
        );
    };


    /* =========================================
       FORMAT CURRENCY
    ========================================= */

    const formatCurrency = (value) => {

        if (!Number.isFinite(value)) {
            return "₹0";
        }

        return new Intl.NumberFormat("en-IN", {

            style: "currency",

            currency: "INR",

            maximumFractionDigits: 0

        }).format(value);
    };


    /* =========================================
       TENURE LABEL
    ========================================= */

    const getTenureLabel = () => {

        if (tenureType === "years") {
            return "Years";
        }

        if (tenureType === "months") {
            return "Months";
        }

        return "Days";
    };


    /* =========================================
       JSX
    ========================================= */

    return (

        <div className="dashboard-page">


            {/* =================================
                NAVBAR
            ================================= */}

            <nav className="dashboard-navbar">


                <Link
                    to="/dashboard"
                    className="dashboard-logo"
                >

                    <div className="dashboard-logo-icon">
                        <FaCoins />
                    </div>


                    <div className="dashboard-logo-text">

                        <span>LOAN</span>

                        <span>WISE</span>

                    </div>

                </Link>


                <div className="dashboard-nav-right">

                    <span className="dashboard-user">
                        Welcome, User
                    </span>


                    <Link
                        to="/"
                        className="logout-button"
                    >

                        <FaSignOutAlt />

                        Logout

                    </Link>

                </div>

            </nav>


            {/* =================================
                MAIN CONTENT
            ================================= */}

            <main className="dashboard-content">


                {/* =================================
                    HEADING
                ================================= */}

                <div className="dashboard-heading">

                    <span className="dashboard-label">
                        FINANCIAL DASHBOARD
                    </span>


                    <h1>

                        Calculate your

                        <span>
                            {" "}EMI.
                        </span>

                    </h1>


                    <p>
                        Enter your loan details and discover
                        your repayment instantly.
                    </p>

                </div>


                {/* =================================
                    CALCULATOR
                ================================= */}

                <section className="calculator-section">


                    {/* =================================
                        INPUT CARD
                    ================================= */}

                    <div className="calculator-card">


                        <div className="calculator-card-header">

                            <div className="calculator-icon">

                                <FaCalculator />

                            </div>


                            <div>

                                <h2>
                                    Loan Details
                                </h2>

                                <p>
                                    Configure your loan
                                </p>

                            </div>

                        </div>


                        {/* =================================
                            LOAN AMOUNT
                        ================================= */}

                        <div className="calculator-input-group">

                            <label>
                                Loan Amount
                            </label>


                            <div className="calculator-input">

                                <FaRupeeSign />


                                <input
                                    type="number"
                                    min="1"
                                    placeholder="Enter loan amount"
                                    value={loanAmount}
                                    onChange={(e) =>
                                        setLoanAmount(
                                            e.target.value
                                        )
                                    }
                                />

                            </div>

                        </div>


                        {/* =================================
                            INTEREST RATE
                        ================================= */}

                        <div className="calculator-input-group">

                            <label>
                                Interest Rate
                            </label>


                            <div className="calculator-input">

                                <FaPercent />


                                <input
                                    type="number"
                                    min="0"
                                    step="0.01"
                                    placeholder="Enter annual interest"
                                    value={interestRate}
                                    onChange={(e) =>
                                        setInterestRate(
                                            e.target.value
                                        )
                                    }
                                />


                                <span className="input-suffix">
                                    / year
                                </span>

                            </div>

                        </div>


                        {/* =================================
                            TENURE
                        ================================= */}

                        <div className="calculator-input-group">

                            <label>
                                Loan Tenure
                            </label>


                            <div className="tenure-wrapper">


                                {/* DURATION INPUT */}

                                <div className="calculator-input tenure-number">

                                    <FaCalendarAlt />


                                    <input
                                        type="number"
                                        min="1"
                                        step="1"
                                        placeholder="Enter duration"
                                        value={loanTenure}
                                        onChange={(e) =>
                                            setLoanTenure(
                                                e.target.value
                                            )
                                        }
                                    />

                                </div>


                                {/* TENURE BUTTONS */}

                                <div className="tenure-selector">


                                    <FaClock />


                                    <button
                                        type="button"
                                        className={
                                            tenureType === "years"
                                                ? "active"
                                                : ""
                                        }
                                        onClick={() =>
                                            changeTenureType(
                                                "years"
                                            )
                                        }
                                    >
                                        Years
                                    </button>


                                    <button
                                        type="button"
                                        className={
                                            tenureType === "months"
                                                ? "active"
                                                : ""
                                        }
                                        onClick={() =>
                                            changeTenureType(
                                                "months"
                                            )
                                        }
                                    >
                                        Months
                                    </button>


                                    <button
                                        type="button"
                                        className={
                                            tenureType === "days"
                                                ? "active"
                                                : ""
                                        }
                                        onClick={() =>
                                            changeTenureType(
                                                "days"
                                            )
                                        }
                                    >
                                        Days
                                    </button>

                                </div>

                            </div>


                            <div className="tenure-hint">

                                Enter duration in{" "}

                                <strong>
                                    {
                                        getTenureLabel()
                                            .toLowerCase()
                                    }
                                </strong>

                            </div>

                        </div>


                        {/* =================================
                            CALCULATE BUTTON
                        ================================= */}

                        <button
                            type="button"
                            className="calculate-button"
                            onClick={calculateEMI}
                        >

                            <FaCalculator />

                            Calculate EMI

                        </button>

                    </div>


                    {/* =================================
                        RESULT CARD
                    ================================= */}

                    <div className="result-card">


                        <div className="result-card-header">

                            <span>
                                YOUR MONTHLY EMI
                            </span>


                            <div className="result-icon">

                                <FaCoins />

                            </div>

                        </div>


                        {/* EMI */}

                        <div className="emi-result">

                            {formatCurrency(
                                animatedEmi
                            )}

                        </div>


                        <div className="result-subtitle">

                            Estimated monthly repayment

                        </div>


                        <div className="result-divider"></div>


                        {/* =================================
                            STATISTICS
                        ================================= */}

                        <div className="result-stat-grid">


                            <div className="result-stat">

                                <span>
                                    Total Interest
                                </span>


                                <strong>

                                    {formatCurrency(
                                        animatedInterest
                                    )}

                                </strong>

                            </div>


                            <div className="result-stat">

                                <span>
                                    Total Payment
                                </span>


                                <strong>

                                    {formatCurrency(
                                        animatedPayment
                                    )}

                                </strong>

                            </div>

                        </div>


                        {/* =================================
                            MESSAGE
                        ================================= */}

                        <div className="result-message">

                            {emi === 0 ? (

                                <>
                                    Enter your loan details
                                    and click

                                    <strong>
                                        {" "}Calculate EMI{" "}
                                    </strong>

                                    to see your repayment.
                                </>

                            ) : (

                                <>
                                    Based on your selected{" "}

                                    <strong>
                                        {
                                            getTenureLabel()
                                                .toLowerCase()
                                        }
                                    </strong>

                                    {" "}tenure, your estimated
                                    monthly repayment is

                                    <strong>
                                        {" "}
                                        {formatCurrency(emi)}
                                    </strong>.
                                </>

                            )}

                        </div>


                        {/* =================================
                            COMPLETE BADGE
                        ================================= */}

                        {emi > 0 && (

                            <div className="result-badge">

                                <FaShieldAlt />

                                Calculation Complete

                            </div>

                        )}

                    </div>

                </section>


                {/* =================================
                    INFO SECTION
                ================================= */}

                <div className="dashboard-info">

                    <div>

                        <FaShieldAlt />

                        Secure Calculation

                    </div>


                    <div>

                        <FaCalculator />

                        Instant Results

                    </div>


                    <div>

                        <FaCoins />

                        Smart Planning

                    </div>

                </div>

            </main>

        </div>
    );
}


export default Dashboard;