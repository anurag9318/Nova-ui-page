import React from 'react'
import { FaRegCheckCircle } from "react-icons/fa";

function About() {
  return (
    <div className='container-fluid mt-5 bg-lightgrey  '>
        <div className="container ">
            <div className="row pt-5">
                <div className="col-12 col-lg-5 mt-5 pe-3" >
                    <p className='fs-1 fw-bold' data-aos='fade-up'>The future of designing starts here</p>
                    <p className='text-secondary' data-aos='fade-up'>Stop wasting time and money designing and managing a website that doesn’t get results. Happiness guaranteed,</p>
                    <ul className='list-unstyled' data-aos='fade-up'>
                        <li className='mt-3'><FaRegCheckCircle className='me-3 text-secondary'/>Stop wasting time and money designing and managing a website that doesn’t get results.</li>
                        <li className='mt-3'><FaRegCheckCircle className='me-3 text-secondary'/>Stop wasting time and money designing and managing.</li>
                        <li className='mt-3'><FaRegCheckCircle className='me-3 text-secondary'/>Stop wasting time and money designing and managing a website that doesn’t get results.</li>
                    </ul>
                    <button className='btn btn-lg bg-btcolor mt-4 ps-4 pe-4 pt-3 pb-3 text-light' data-aos='fade-up'>Learn More</button>
                </div>
                <div className="col-12 col-lg-7 mb-5 mt-3" data-aos='fade-up'>
                    <img src="https://themewagon.github.io/Nova-Bootstrap5_beta1/assets/img/about/about-4/about-img.svg" alt="" width={'100%'} height={'100%'} />
                </div>
            </div>
        </div>
      
    </div>
  )
}

export default About
