import React from 'react'
import { Swiper, SwiperSlide } from 'swiper/react';


import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';
import { TfiAngleLeft } from "react-icons/tfi";
import { TfiAngleRight } from "react-icons/tfi";



import { Autoplay, Pagination, Navigation } from 'swiper/modules';

function Pricing() {
  return (
    <div className='container-fluid pt-5 bg-body-tertiary pb-5  '>
      <div className="container pt-5">
        <div className="row">
          <div className="col-12 col-lg-5 pt-5">
            <p className='fs-1 text-dark fw-bold pt-5' data-aos='fade-up'>Pricing Plan</p>
            <p className='text-secondary' data-aos='fade-up'>Stop wasting time and money designing and managing a website that doesn’t get results. Happiness guaranteed!Stop wasting time and money designing and managing a website that doesn’t get results. Happiness guaranteed!</p>
            <div className='ps-5 pe-5'>
              <div className='float-start float-lg-end arrowbox d-flex'>
                <div className='arrow fs-3 fw-light'><TfiAngleLeft /></div>
                <div className='arrow fs-3'><TfiAngleRight /></div>
              </div>
            </div>
          </div>
          <div className="col-12 col-lg-7 mt-4" data-aos='fade-up'>
            <Swiper
              spaceBetween={30}
              centeredSlides={true}
              autoplay={{
                delay: 2500,
                disableOnInteraction: false,
              }}
              pagination={{
                clickable: true,
              }}
              navigation={false}
              modules={[Autoplay, Pagination, Navigation]}
              className="mySwiper"
            >
              <SwiperSlide>
                <div className="row row-cols-1 row-cols-md-2 g-4 mb-5">
                  <div className="col">
                    <div className="card text-center p-4 border-0 shadow">
                      <div className="card-body">
                        <h5>Basic Design</h5>
                        <h3 className="card-title fw-bold text-dark p-2">Web Design</h3>
                        <h1 className='text-primary fw-bold'>$ 29.00</h1>
                        <p className="card-text mt-3">
                          Carefully crafted component
                        </p>
                        <p>Amazing page examples</p>
                        <p>Super friendly support team</p>
                        <p>Awesome Support</p>
                        <button className='btn btn-primary fw-bold rounded-5 fs-6 text-light ps-4 pe-4 p-2 mt-4'>Get Started</button>
                      </div>

                    </div>
                  </div>
                  <div className="col d-none d-lg-block">
                    <div className="card text-center p-4 border-0 shadow">
                      <div className="card-body">
                        <h5>Standard Design</h5>
                        <h3 className="card-title text-dark fw-bold p-2">Web Development</h3>
                        <h1 className='text-primary fw-bold'>$ 89.00</h1>
                        <p className="card-text mt-3">
                          Carefully crafted component
                        </p>
                        <p>Amazing page examples</p>
                        <p>Super friendly support team</p>
                        <p>Awesome Support</p>
                        <button className='btn btn-primary fw-bold rounded-5 fs-6 text-light ps-4 pe-4 p-2 mt-4'>Get Started</button>
                      </div>

                    </div>
                  </div>
                </div>

              </SwiperSlide>
              <SwiperSlide >
                <div className="row row-cols-1 row-cols-md-2 g-4 mb-4">
                  <div className="col">
                    <div className="card text-center p-4 border-0 shadow">
                      <div className="card-body">
                        <h5>Standard Design</h5>
                        <h3 className="card-title text-dark fw-bold p-2">Web Development</h3>
                        <h1 className='text-primary fw-bold'>$ 89.00</h1>
                        <p className="card-text mt-3">
                          Carefully crafted component
                        </p>
                        <p>Amazing page examples</p>
                        <p>Super friendly support team</p>
                        <p>Awesome Support</p>
                        <button className='btn btn-primary fw-bold rounded-5 fs-6 text-light ps-4 pe-4 p-2 mt-4'>Get Started</button>
                      </div>

                    </div>
                  </div>
                  <div className="col d-none d-lg-block">
                    <div className="card text-center p-4 border-0 shadow">
                      <div className="card-body">
                        <h5>Basic Design</h5>
                        <h3 className="card-title fw-bold text-dark p-2">Web Design</h3>
                        <h1 className='text-primary fw-bold'>$ 29.00</h1>
                        <p className="card-text mt-3">
                          Carefully crafted component
                        </p>
                        <p>Amazing page examples</p>
                        <p>Super friendly support team</p>
                        <p>Awesome Support</p>
                        <button className='btn btn-primary fw-bold rounded-5 fs-6 text-light ps-4 pe-4 p-2 mt-4'>Get Started</button>
                      </div>

                    </div>
                  </div>

                </div>
              </SwiperSlide>

            </Swiper>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Pricing
