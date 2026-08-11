import { Link } from "react-router-dom";
import { FaCoins, FaArrowRight } from "react-icons/fa";
import "./Navbar.css";

function Navbar() {
    return (
        <nav className="navbar">

            <div className="navbar-logo">
                <div className="logo-icon">
                    <FaCoins />
                </div>

                <div className="logo-text">
                    <span>LOAN</span>
                    <span>WISE</span>
                </div>
            </div>

            <div className="navbar-links">
                <Link to="/">Home</Link>
                <Link to="/login" className="nav-login">
                    Login
                </Link>

                <Link to="/login" className="nav-button">
                    Get Started
                    <FaArrowRight />
                </Link>
            </div>

        </nav>
    );
}

export default Navbar;