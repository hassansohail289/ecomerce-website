import React, { useState, useEffect, useRef } from 'react';
import { FaHeart } from "react-icons/fa";
import { FaBagShopping } from "react-icons/fa6";
import { BsSearch } from "react-icons/bs";
import { TbMenu2 } from "react-icons/tb";
import { useCart } from '../CartProvider/CartProvider.jsx'; // CORRECTED PATH
import { Link, NavLink } from 'react-router-dom';

const Navbar = () => {
    const [showMenu, setShowMenu] = useState(false);
    const menuRef = useRef(null);
    const { wishlistCount, cartCount } = useCart(); // Get counts from context

    // Close menu if clicked outside
    useEffect(() => {
        const handleClickOutside = (event) => {
            if (menuRef.current && !menuRef.current.contains(event.target)) {
                setShowMenu(false); // Close the menu if clicked outside
            }
        };

        document.addEventListener('mousedown', handleClickOutside);

        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, []);

    const toggleMenu = () => {
        setShowMenu(prev => !prev); // Toggle the menu (true/false)
    };

    // Helper for NavLink styling
    const getNavLinkClass = ({ isActive }) =>
      `font-semibold tracking-wider ${isActive ? 'text-orange-500' : 'text-zinc-800 hover:text-orange-500'}`;

    return (
        <div>
            <header className='bg-white fixed top-0 left-0 right-0 z-50 shadow-lg'>
                <nav className='max-w-[1400px] mx-auto md:h-[14vh] h-[10vh] items-center flex justify-between px-10'>
                    <Link to="/" className='text-3xl font-bold'>
                        Gr<span className='text-orange-500'>O</span>cify
                    </Link>

                    {/* Desktop menu - Use NavLink for active styling */}
                    <ul className='md:flex items-center gap-x-10 hidden'>
                        <li><NavLink to="/" className={getNavLinkClass}>Home</NavLink></li>
                        {/* Note: Dummy links updated to use NavLink and consistent structure */}
                        <li><NavLink to="/About" className={getNavLinkClass}>About us</NavLink></li>
                        <li><NavLink to="/Process" className={getNavLinkClass}>Process</NavLink></li>
                        <li><NavLink to="/Contact" className={getNavLinkClass}>Contact Us</NavLink></li>
                    </ul>

                    {/* Nav Actions */}
                    <div className='flex items-center gap-x-5'>
                        {/* Search Input - Adjusted styling for rounded full search */}
                        <div className='md:flex p-1 border-2 rounded-full border-orange-300 hidden'>
                            <input type="text" name='text' id='text' placeholder='Search...' autoComplete='off' className='flex-1 h-[5vh] px-3 focus:outline-none rounded-l-full' />
                            <button className='bg-linear-to-b from-orange-400 to-orange-700 text-white w-10 h-10 flex justify-center items-center rounded-full text-2xl'>
                                <BsSearch />
                            </button>
                        </div>

                        {/* Heart (Wishlist) with count */}
                        <Link to="/Wishlist" className='text-zinc-800 text-2xl relative'>
                            <FaHeart />
                            {wishlistCount > 0 && (
                                <span className='absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center font-bold'>
                                    {wishlistCount}
                                </span>
                            )}
                        </Link>
                        
                        {/* Shopping Cart (Bag) with count */}
                        <Link to="/Cart" className='text-zinc-800 text-2xl relative'>
                            <FaBagShopping />
                            {cartCount > 0 && (
                                <span className='absolute -top-2 -right-2 bg-orange-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center font-bold'>
                                    {cartCount}
                                </span>
                            )}
                        </Link>

                        {/* Hamburger Menu */}
                        <button className='text-zinc-600 text-3xl md:hidden' onClick={toggleMenu}>
                            <TbMenu2 />
                        </button>
                    </div>
                </nav>
            </header>

            {/* Mobile Menu */}
            <div ref={menuRef} className={`md:hidden fixed top-0 left-0 right-0 h-full bg-white p-5 transition-transform duration-300 ease-in-out ${showMenu ? 'transform translate-x-0' : 'transform -translate-x-full'} z-100`}> {/* Increased Z-index */}
                <ul className='flex flex-col gap-y-5 pt-20'> {/* Added padding-top to account for fixed Navbar */}
                    <li><Link to="/" className='font-semibold tracking-wider text-zinc-800' onClick={() => setShowMenu(false)}>Home</Link></li>
                    <li><Link to="/About" className='font-semibold tracking-wider text-zinc-800' onClick={() => setShowMenu(false)}>About us</Link></li>
                    <li><Link to="/Process" className='font-semibold tracking-wider text-zinc-800' onClick={() => setShowMenu(false)}>Process</Link></li>
                    <li><Link to="/Contact" className='font-semibold tracking-wider text-zinc-800' onClick={() => setShowMenu(false)}>Contact Us</Link></li>
                    {/* Search Input for mobile */}
                    <li className='p-1 border-2 rounded-full border-orange-300'>
                        <input type="text" name='text' id='text' placeholder='Search...' autoComplete='off' className='flex-1 h-[5vh] px-3 focus:outline-none rounded-l-full' />
                        <button className='bg-linear-to-b from-orange-400 to-orange-700 text-white w-10 h-10 flex justify-center items-center rounded-full text-2xl'>
                            <BsSearch />
                        </button>
                    </li>
                </ul>
            </div>
        </div>
    );
};

export default Navbar;
