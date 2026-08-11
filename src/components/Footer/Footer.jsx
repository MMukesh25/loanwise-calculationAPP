import { Link } from "react-router-dom";
import {
    FaCoins,
    FaInstagram,
    FaLinkedinIn,
    FaGithub
} from "react-icons/fa";

import "./Footer.css";

function Footer() {

    return (
        <footer className="home-footer">

            <div className="footer-container">

                {/* Brand */}

                <div className="footer-brand">

                    <div className="footer-logo">
                        <FaCoins />
                    </div>

                    <div>
                        <h3>
                            LOAN<span>WISE</span>
                        </h3>

                        <p>
                            Smarter borrowing.
                            Better planning.
                        </p>
                    </div>

                </div>


                {/* Navigation */}

                <div className="footer-navigation">

                    <h4>
                        Navigate
                    </h4>

                    <Link to="/">
                        Home
                    </Link>

                    <Link to="/login">
                        Login
                    </Link>

                    <Link to="/login">
                        Get Started
                    </Link>

                </div>


                {/* Social */}

                <div className="footer-social">

                    <h4>
                        Connect
                    </h4>

                    <div className="social-icons">

                        <a href="#" aria-label="Instagram">
                            <FaInstagram />
                        </a>

                        <a href="#" aria-label="LinkedIn">
                            <FaLinkedinIn />
                        </a>

                        <a href="#" aria-label="GitHub">
                            <FaGithub />
                        </a>

                    </div>

                </div>

            </div>


            {/* Bottom */}

            <div className="footer-bottom">

                <span>
                    © 2026 LoanWise
                </span>

                <span>
                    Smart financial planning made simple.
                </span>

            </div>

        </footer>
    );
}

export default Footer;