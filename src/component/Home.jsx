import React from 'react'
import Navbar from './Navbar'
import { FaAngleRight } from "react-icons/fa6";
import Features from './Features'
import About from './About'
import Pricing from './Pricing';
import Contact from './Contact';
import Footer from './Footer';
function Home() {
    return (
        <>
        <div className='hero'>
            
            <div className="container">
                <div className="row header">
                    <div className="col-12 col-lg-6 mt-5 mb-5">
                        <p className='largeH1' data-aos='fade-up'>You're Using Free Lite Version</p>
                        <p className='mt-5 text-secondary' data-aos='fade-up'>Please purchase full version of the template to get all sections and<br />  permission to use with commercial projects.</p>
                        <button className='btn  bg-btcolor rounded-5 p-3 ps-4 fs-5 mt-3 text-light' data-aos='fade-up'> Get Started <FaAngleRight className='fs-5 ms-2 mt-0' /></button>
                    </div>
                    <div className="col-12 col-lg-6 ps-5 pe-5" data-aos='fade-up'>
                        <img src="https://themewagon.github.io/Nova-Bootstrap5_beta1/assets/img/hero/hero-5/hero-img.svg" alt="" width={"100%"} height={"100%"} />
                    </div>
                </div>
            </div>

        </div>
        <Features/>
        <About/>
        <Pricing/>
        <Contact/>
        <Footer/>
        </>
    )
}

export default Home
