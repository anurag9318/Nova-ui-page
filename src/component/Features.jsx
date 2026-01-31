import React from 'react'
import { TbVectorBezier } from "react-icons/tb";
import { LuCookie } from "react-icons/lu";
import { ImStatsDots } from "react-icons/im";
import { FaLaptopCode } from "react-icons/fa6";
import { CiLock } from "react-icons/ci";
import { FaCode } from "react-icons/fa6";
function Features() {
    return (
        <div className='container mt-5'>
            <div className="row text-center" data-aos='fade-up'>
                <h1 className='fw-bold mb-3'>Specializing In</h1>
                <p className='text-secondary'>
                    Stop wasting time and money designing and managing a website that <br /> doesn’t get results. Happiness guaranteed!</p>
            </div>
            <div className="row row-cols-1 row-cols-md-3 g-4 mt-4">
                <div className="col" data-aos='fade-up' >
                    <div className="card p-5 mb-4 text-center rounded-5 shadow  cardshadow">
                        <div className='imgdiv text-center fs-1'><TbVectorBezier /></div>
                        <div className="card-body">
                            <h5 className="card-title fw-bold fs-4">Graphic Design</h5>
                            <p className="card-text mt-4 text-secondary">
                                Short description for the ones who look for something new.
                            </p>
                        </div>
                    </div>
                </div>
                <div className="col" data-aos='fade-up'>
                    <div className="card p-5 mb-4 text-center rounded-5 shadow  cardshadow">
                        <div className='imgdiv text-center fs-1'><LuCookie/></div>
                        <div className="card-body">
                            <h5 className="card-title fw-bold fs-4">Print Design</h5>
                            <p className="card-text mt-4 text-secondary">
                                Short description for the ones who look for something new.
                            </p>
                        </div>
                    </div>
                </div>
                 <div className="col" data-aos='fade-up'>
                    <div className="card p-5 mb-4 text-center rounded-5 shadow  cardshadow">
                        <div className='imgdiv text-center fs-1'><ImStatsDots/></div>
                        <div className="card-body">
                            <h5 className="card-title fw-bold fs-4">Business Analysis</h5>
                            <p className="card-text mt-4 text-secondary">
                                Short description for the ones who look for something new.
                            </p>
                        </div>
                    </div>
                </div>
                 <div className="col" data-aos='fade-up'>
                    <div className="card p-5 mb-4 text-center rounded-5 shadow  cardshadow">
                        <div className='imgdiv text-center fs-1'><FaLaptopCode/></div>
                        <div className="card-body">
                            <h5 className="card-title fw-bold fs-4">Web Development</h5>
                            <p className="card-text mt-4 text-secondary">
                                Short description for the ones who look for something new.
                            </p>
                        </div>
                    </div>
                </div>
                 <div className="col" data-aos='fade-up'>
                    <div className="card p-5 mb-4 text-center rounded-5 shadow  cardshadow">
                        <div className='imgdiv text-center fs-1'><CiLock/></div>
                        <div className="card-body">
                            <h5 className="card-title fw-bold fs-4">Best Security</h5>
                            <p className="card-text mt-4 text-secondary">
                                Short description for the ones who look for something new.
                            </p>
                        </div>
                    </div>
                </div>
                 <div className="col" data-aos='fade-up'>
                    <div className="card p-5 mb-4 text-center rounded-5 shadow  cardshadow">
                        <div className='imgdiv text-center fs-1'><FaCode/></div>
                        <div className="card-body">
                            <h5 className="card-title fw-bold fs-4">Web Design</h5>
                            <p className="card-text mt-4 text-secondary">
                                Short description for the ones who look for something new.
                            </p>
                        </div>
                    </div>
                </div>
            </div>


        </div>
    )
}

export default Features
