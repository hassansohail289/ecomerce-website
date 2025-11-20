import React from 'react';
// CORRECTED PATH: Navigate one level up (to Components/) and then down into CartContext/
import { useCart } from '../CartProvider/CartProvider.jsx'; 
import Heading from '../Heading/Heading.jsx'; 

const WishlistPage = () => {
    const { wishlist, toggleWishlist, addToCart } = useCart();

    return (
        <div className='py-20 max-w-[1400px] mx-auto px-10 min-h-[70vh] pt-40'>
            <Heading highlight="Your" Heading=" Wishlist" />

            {wishlist.length === 0 ? (
                <div className='text-center py-10'>
                    <p className='text-2xl text-zinc-600'>Your wishlist is empty. Start adding some favorites!</p>
                </div>
            ) : (
                <div className='grid grid-cols-1 md:grid-cols-3 gap-8 mt-10'>
                    {wishlist.map(product => (
                        <div key={product.id} className='bg-zinc-100 p-5 rounded-xl flex items-center shadow-lg'>
                            <div className='w-20 h-20 mr-4'>
                                <img src={product.image} alt={product.name} className='w-full h-full object-contain' />
                            </div>
                            <div className='flex-1'>
                                <h3 className='text-xl font-bold text-zinc-800'>{product.name}</h3>
                                <p className='text-lg text-orange-500 font-semibold'>${product.price.toFixed(2)}</p>
                            </div>
                            <div className='flex flex-col gap-2'>
                                <button
                                    onClick={() => addToCart(product)}
                                    className='bg-orange-500 text-white px-4 py-2 rounded-lg text-sm hover:bg-orange-600 transition'
                                >
                                    Add to Cart
                                </button>
                                <button
                                    onClick={() => toggleWishlist(product)}
                                    className='bg-red-500 text-white px-4 py-2 rounded-lg text-sm hover:bg-red-600 transition'
                                >
                                    Remove
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}

export default WishlistPage;