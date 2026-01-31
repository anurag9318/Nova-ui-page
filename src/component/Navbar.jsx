import React, { useEffect, useState } from 'react'
import { PiShoppingCart } from "react-icons/pi";
import { PiBellSimpleThin } from "react-icons/pi";
import 'bootstrap/dist/css/bootstrap.css'
import 'bootstrap/dist/js/bootstrap.bundle.js'
import { Link } from 'react-router-dom'


function Navbar() {
    const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50); // change value if needed
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);
    
    return (
        <div className={`navbar ${scrolled ? "navbar-scrolled" : ""} container-fluid sticky-top`}>
            <nav className="navbar navbar-expand-lg ">
                <div className="container-fluid">
                    <Link className="navbar-brand" to="/">
                        <img src="https://themewagon.github.io/Nova-Bootstrap5_beta1/assets/img/logo/logo.svg" alt="" />
                    </Link>
                    <button
                        className="navbar-toggler"
                        type="button"
                        data-bs-toggle="collapse"
                        data-bs-target="#navbarSupportedContent"
                        aria-controls="navbarSupportedContent"
                        aria-expanded="false"
                        aria-label="Toggle navigation"
                    >
                        <span className="navbar-toggler-icon" />
                    </button>
                    <div className="collapse navbar-collapse " id="navbarSupportedContent">
                        <ul className="navbar-nav fs-6  ms-lg-auto  mb-2 mb-lg-0">
                            <li className="nav-item navmenus rounded-5 ">
                                <Link className="nav-link active" aria-current="page" to="/">
                                    Home
                                </Link>
                            </li>
                            <li className="nav-item navmenus rounded-5">
                                <Link className="nav-link" to="/Features">
                                    Features
                                </Link>
                            </li>

                            <li className="nav-item navmenus rounded-5">
                                <Link className="nav-link " to="/About" >
                                    About
                                </Link>
                            </li>
                            <li className="nav-item navmenus rounded-5">
                                <Link className="nav-link " to="/Pricing" >
                                    Pricing
                                </Link>
                            </li>
                            <li className="nav-item navmenus rounded-5">
                                <Link className="nav-link " to="/Contact" >
                                    Contact
                                </Link>
                            </li>
                            <div className='mt-1'>
                                <PiShoppingCart className='m-2' />
                                <PiBellSimpleThin className='m-2' />
                            </div>
                        </ul>

                    </div>
                </div>
            </nav>
        </div>

    )
}

export default Navbar
