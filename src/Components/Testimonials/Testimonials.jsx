import React from 'react'
import Heading from '../Heading/Heading'
import { IoIosArrowForward } from "react-icons/io";
import { IoIosArrowBack } from "react-icons/io";
import Customer1 from '../../assets/customer1.jpg';
import Customer2 from '../../assets/customer2.jpg';
import Customer3 from '../../assets/customer3.jpg';
import Customer4 from '../../assets/customer4.jpg';
import Customer5 from '../../assets/customer5.jpg';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import { FaStar } from 'react-icons/fa';


const Testimonials = () => {
    return (



        <section>
            <div className='max-w-[1400px] px-10 mx-auto py-20 '>
                <Heading highlight="Customers" Heading=" Saying" />
                {/* Parent Div */}
                <div className=' flex justify-end py-5 gap-x-3'>

                    <button className=' custom-prev text-2xl rounded-lg w-11 h-11 bg-zinc-100 text-zinc-800 flex justify-center items-center  hover:bg-linear-to-b from-orange-400 to-orange-400 hover:text-white cursor-pointer'>
                        <IoIosArrowBack />

                    </button>

                    <button className=' custom-next text-2xl rounded-lg w-11 h-11 bg-zinc-100 text-zinc-800 flex justify-center items-center  hover:bg-linear-to-b from-orange-400 to-orange-400 hover:text-white cursor-pointer'>
                        <IoIosArrowForward />
                    </button>


                </div>
                <Swiper
                 navigation={{
                    nextEl: ".custom-next",
                    prevEl: ".custom-prev",
                 }} 
                 loop={true} 
                 breakpoints={{
                    640:{slidesPerView:1,spaceBetween:20},
                    768:{slidesPerView:2,spaceBetween:20},
                    1080:{slidesPerView:3,spaceBetween:20},

                 }}
                 modules={[Navigation]} className="mySwiper">
                    {review.map(item => {
                        return (
                            <SwiperSlide className='bg-zinc-100 rounded-xl p-8'>

                                <div className='flex gap gap-5 items bg-center'>
                                    <div className='w-16 h-16 rounded-full bg-red-500 outline-2 outline-orange-500 outline-offset-4 overflow-hidden' >
                                        <img src={item.image} className='h-full w-full' />

                                    </div>

                                    <div>
                                        <h5 className='text-xl font-bold'>{item.name}</h5>
                                        <p className='text-zinc-600'> {item.profesion} </p>
                                        <span className='flex text-yellow-400 text-xl gap-1 mt-2'>
                                            {Array.from({length:item.rating},(_,index)=>(
                                                 <FaStar/>
                                            ))}
                                        </span>
                                    </div>
                                </div>

                                <div className='mt-10 min-h-[15vh]'>
                                    <p className='text-zinc-600'>{item.para}</p>
                                </div>

                            </SwiperSlide>

                        )

                    })
                    }
                </Swiper>








            </div>
        </section>
    )
}

export default Testimonials


const review = [
    {
        id: 1,
        name: 'Emily Johnson',
        profesion: 'Food Blogger',
        rating: 3,
        para: 'FreshBasket is my go-to store for all grocery needs. Their produce is always fresh, and the delivery is super fast. I love the user-friendly interface and variety of organic options!',
        image: Customer1,


    },
    {
        id: 2,
        name: 'David Smith',
        profesion: 'Chef',
        rating: 3,
        para: 'As a chef, quality ingredients are everything. FreshBasket consistently delivers the best vegetables, herbs, and pantry staples. Highly recommended!',
        image: Customer2,


    },
    {
        id: 3,
        name: 'Alya Zahra',
        profesion: 'Model',
        rating: 5,
        para: "Shopping online with FreshBasket has saved me so much time. I trust them for my family weekly gorccerie's",
        image: Customer3,


    },
    {
        id: 4,
        name: 'Carlos Mendes',
        profesion: 'Fitness Coach',
        rating: 4,
        para: 'I appreciate the selection of healthy foods and clean-label products. FreshBasket has been a great partner in my wellness journey!',
        image: Customer4,


    },
    {
        id: 5,
        name: 'Natcha Phongchai',
        profesion: 'Nutritionist',
        rating: 4,
        para: 'FreshBasket offers high-quality groceries at reasonable prices. Their organic section is impressive, and their customer service is top-notch.',
        image: Customer5,


    },
]