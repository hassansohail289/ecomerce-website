import React from 'react'
import { IoIosArrowDroprightCircle } from "react-icons/io"; 

const Footer = () => {
    return (
        <footer className='bg-zinc-100 py-20'>
            <div className='flex flex-wrap gap-y-12 mx-auto px-10 max-w-[1400px]'>
                {/* Logo and Description */}
                <div className='flex-1 basis-[300px]'>
                    <a href="#" className='text-3xl font-bold'>
                        Gr<span className='text-orange-500'>O</span>cify
                    </a>
                    <p className='text-zinc-600 mt-6 max-w-[350px]'>
                        Bred for a high content of beneficial substances. Our products are all fresh and healthy.
                    </p>
                </div>

                {/* Company Links */}
                <ul className='flex-1'>
                    <li>
                        <h5 className='text-zinc-800 text-2xl font-bold'>Company</h5>
                    </li>
                    <li className='text-zinc-800 hover:text-orange-500 mt-6'>
                        <a href="#">About</a>
                    </li>
                    <li className='text-zinc-800 hover:text-orange-500 mt-6'>
                        <a href="#">Faq's</a>
                    </li>
                </ul>

                {/* Support Links */}
                <ul className='flex-1'>
                    <li>
                        <h5 className='text-zinc-800 text-2xl font-bold'>Support</h5>
                    </li>
                    <li className='text-zinc-800 hover:text-orange-500 mt-6'>
                        <a href="#">Support center</a>
                    </li>
                    <li className='text-zinc-800 hover:text-orange-500 mt-6'>
                        <a href="#">Contact us</a>
                    </li>
                </ul>

                {/* Stay Connected Section */}
                <div className='flex-1'>
                    <h5 className='text-zinc-800 text-2xl font-bold'>Stay Connected</h5>
                    <p className='text-zinc-600 mt-6'>
                        Questions or Feedback? <br />
                        We'd love to hear from you.
                    </p>

                    <div className='flex p-1 rounded-lg mt-6 bg-white'>
                        <input 
                            type="email" 
                            name='Email' 
                            id='email' 
                            autoComplete='off' 
                            placeholder='Email Address' 
                            className='h-[5vh] pl-4 flex-1 rounded-l-lg' 
                        />
                        <button className='bg-linear-to-b from-orange-300 to-orange-500 p-2 rounded-lg text-white text-2xl hover:bg-orange-700'>
                            <IoIosArrowDroprightCircle />
                        </button>
                    </div>
                </div>
            </div>

            {/* Rights Reserved */}
            <div className='text-center mt-10 text-zinc-800'>
                <p className='text-sm'>
                    2025 &copy; Grocify. All rights reserved.
                </p>
            </div>
        </footer>
    );
}

export default Footer;
