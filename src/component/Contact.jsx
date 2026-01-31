import React from 'react'
import { BiUser } from "react-icons/bi";
import { FaRegEnvelope } from "react-icons/fa6";
import { IoCallOutline } from "react-icons/io5";
import { AiOutlineFontColors } from "react-icons/ai";
import { MdOutlineMessage } from "react-icons/md";
import { RiTelegram2Fill } from "react-icons/ri";
import { SlLocationPin } from "react-icons/sl";
import { yupResolver } from '@hookform/resolvers/yup';
import { useForm } from 'react-hook-form';
import Swal from 'sweetalert2';
import * as yup from 'yup'

function Contact() {
    const schema = yup.object().shape({
        name: yup.string().required().trim(),
        email: yup.string().required().email(),
        phone: yup.string().required().min(10).max(10),
        subject: yup.string().required().min(5),
        message: yup.string().required().min(10).max(100)
    })
    const { handleSubmit, register, reset, formState: { errors } } = useForm({
        resolver: yupResolver(schema)
    })
    const handleRegister = (data) => {
        Swal.fire('send', 'message send successfully', 'success')
        reset()
    }
    return (
        <>
            <div className='container-fluid bg-lightgrey pb-5 '>
                <div className="container pt-5">
                    <div className="row text-center pt-5">
                        <p className='fs-1 fw-bold '> Get in touch</p>
                        <p >Stop wasting time and money designing and managing a website that <br /> doesn’t get results. Happiness guaranteed!</p>
                    </div>
                    <div className="row">

                        <div className="col-12 col-lg-8 p-3">
                            <form onSubmit={handleSubmit(handleRegister)} >
                            <div className="row mt-4">
                                <div className="col-12 col-lg-6 ">
                                    <div className='input-group'>
                                        <span className="input-group-text border-0 bg-light p-3" ><BiUser /></span>
                                        <input {...register("name")} type='text' placeholder='Name' className='form-control p-3 ps-0 border-0'></input>

                                    </div>
                                    {errors?.name && <p className='text-danger'>{errors?.name?.message}</p>}

                                </div>
                                <div className="col-12 col-lg-6">
                                    <div className='input-group'>
                                        <span className="input-group-text border-0 bg-light p-3" ><FaRegEnvelope /></span>
                                        <input {...register("email")} type='email' placeholder='Email' className='form-control p-3 ps-0 border-0'></input>

                                    </div>
                                    {errors?.email && <p className='text-danger'>{errors?.email?.message}</p>}
                                </div>
                            </div>
                            <div className="row mt-4">
                                <div className="col-12 col-lg-6"> <div className='input-group'>
                                    <span className="input-group-text border-0 bg-light p-3" ><IoCallOutline /></span>
                                    <input {...register("phone")} type='text' placeholder='Number' className='form-control p-3 ps-0 border-0'></input>
                                </div>
                                    {errors?.phone && <p className='text-danger'>{errors?.phone?.message}</p>}
                                </div>
                                <div className="col-12 col-lg-6">  <div className='input-group'>
                                    <span className="input-group-text border-0 bg-light p-3" ><AiOutlineFontColors /></span>
                                    <input {...register("subject")} type='text' placeholder='Subject' className='form-control p-3 ps-0 border-0'></input>
                                </div>
                                    {errors?.subject && <p className='text-danger'>{errors?.subject?.message}</p>}
                                </div>
                            </div>
                            <div className='mt-4'> <div className='input-group justify-content-top'>
                                <span className="input-group-text border-0 bg-light   p-3" ><MdOutlineMessage /></span>
                                <textarea {...register("message")} placeholder='Message' className='form-control p-3 border-0 ' style={{ height: "150px" }}></textarea>
                            </div>
                                {errors?.message && <p className='text-danger'>{errors?.message?.message}</p>}
                            </div>
                            <input type='submit' className='btn btn-lg bg-primary text-light mt-4 ps-4 pe-4 ' value="Submit"></input>
                        </form>
                    </div>

                    <div className="col-12 col-lg-4 p-3 ps-5 pe-4 ">
                        <div className='d-flex p-3 mt-4 contdiv rounded'>
                            <div className="contactcircle fs-3 fs-bold text-center "> <IoCallOutline /> </div>
                            <div className='mt-2 ms-2'> <p className='m-0 p-0'>0045939863784 </p>
                                <p className='m-0 p-0'> +004389478327</p>
                            </div>
                        </div>
                        <div className='d-flex p-3 mt-4 contdiv rounded'>
                            <div className="contactcircle fs-3 fs-bold text-center "> <FaRegEnvelope /> </div>
                            <div className='mt-2 ms-2'> <p className='m-0 p-0'>yourmail@gmail.com</p>
                                <p className='m-0 p-0'> admin@yourwebsite.com</p>
                            </div>
                        </div>
                        <div className='d-flex p-3 mt-4 contdiv rounded'>
                            <div className="contactcircle fs-3 fs-bold text-center "> <SlLocationPin /> </div>
                            <div className='mt-2 ms-2'> <p className='m-0 p-0'>John's House, 13/5 Road, </p>
                                <p className='m-0 p-0'> Sidny United State Of America </p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div >

            <div className="container-fluid pt-5 pb-5" data-aos='fade-up'>
                <div className="container mt-5 mb-5">
                    <img src="https://themewagon.github.io/Nova-Bootstrap5_beta1/assets/img/clients/brands.svg" alt="" width={'100%'} height={'100%'} />
                </div>
            </div>
        </>
    )
}

export default Contact
