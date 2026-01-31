import React from 'react'
import { FaFacebookF } from "react-icons/fa6";
import { FaTwitter } from "react-icons/fa";
import { RiInstagramFill } from "react-icons/ri";
import { FaLinkedin } from "react-icons/fa";
import { AiOutlineApple } from "react-icons/ai";
import { IoLogoGooglePlaystore } from "react-icons/io5";

function Footer() {
    return (
        <div className='container-fluid pt-5 bg-lightgrey'>
            <div className="container pb-5 ">
                <div className="row">
                    <div className="col-12 col-lg-4 p-5" data-aos='fade-up'>
                        <img src="https://themewagon.github.io/Nova-Bootstrap5_beta1/assets/img/logo/logo.svg" alt="" />
                        <p className='mt-5 text-secondary'>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Facilisis nulla placerat amet amet congue.</p>
                        <div className='d-flex mt-4'>
                            <div className="footercircle fs-4 fs-bold text-center "> <FaFacebookF /> </div>
                            <div className="footercircle fs-4 fs-bold text-center "> <FaTwitter /> </div>
                            <div className="footercircle fs-4 fs-bold text-center "> <RiInstagramFill /> </div>
                            <div className="footercircle fs-4 fs-bold text-center "> <FaLinkedin /> </div>
                        </div>
                    </div>
                    <div className="col-12 col-lg-8 mt-5 ">
                        <div className="row">
                            <div className="col-12 col-lg-3 ms-5 text-secondary" data-aos='fade-up'>
                                <p className='fs-5 text-dark pb-4 fw-bold'>Quick Link </p>
                                <p>Home</p>
                                <p>Service</p>
                                <p>Testimonial</p>
                                <p>Contact</p>
                            </div>
                            <div className="col-12 col-lg-4 ms-5 ms-lg-0 text-secondary" data-aos='fade-up'>
                                <p className='fs-5 text-dark pb-4 fw-bold'>Services
                                </p>
                                <p>Web Design</p>
                                <p>Web Development</p>
                                <p>Seo Optimization</p>
                                <p>Blog Writing </p>
                            </div>
                            <div className="col-12 col-lg-4 ms-5 ms-lg-0" data-aos='fade-up'>
                                <p className='text-dark fs-5 fw-bold'>Download App</p>
                                <div className='d-flex p-2 ps-3 pe-3 mt-4 countdiv2 rounded'>
                                    <div className=" fs-1 fs-bold text-center mt-0 "> <AiOutlineApple /> </div>
                                    <div className='mt-2 ms-2'> <p className='m-0 p-0'>Download on the<br/> <b className='fs-5'>App Store</b> </p>  
                                    </div>
                                </div>
                                <div className='d-flex p-2 ps-3 pe-3 mt-4 countdiv2 rounded'>
                                    <div className=" fs-1 fs-bold text-center mt-0 "> <IoLogoGooglePlaystore /> </div>
                                    <div className='mt-2 ms-2'> <p className='m-0 p-0'>Get it on<br/> <b className='fs-5'>Play Store</b> </p>  
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                <hr></hr>
                <p className='text-center'>Design and Developed by UIdeck Built-with Lindy UI Kit. Distributed by ThemeWagon</p>
            </div>


        </div>
    )
}

export default Footer
