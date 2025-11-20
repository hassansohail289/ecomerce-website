import React from 'react';
// CORRECTED PATH: Navigate one level up (to Components/) and then down into CartContext/
import { useCart } from '../CartProvider/CartProvider.jsx'; 
import Heading from '../Heading/Heading.jsx'; 
import Button from '../Button/button.jsx'; 

const CartPage = () => {
    const { cart } = useCart();

    const calculateTotal = () => {
        return cart.reduce((total, item) => total + item.price * item.quantity, 0);
    };

    return (
        <div className='py-20 max-w-[1400px] mx-auto px-10 min-h-[70vh] pt-40'>
            <Heading highlight="Your" Heading=" Shopping Bag" />

            {cart.length === 0 ? (
                <div className='text-center py-10'>
                    <p className='text-2xl text-zinc-600'>Your cart is empty. Time to shop for fresh essentials!</p>
                </div>
            ) : (
                <div className='flex flex-col lg:flex-row gap-10 mt-10'>
                    {/* Cart Items List */}
                    <div className='grow space-y-4'>
                        {cart.map(item => (
                            <div key={item.id} className='bg-zinc-100 p-4 rounded-xl flex items-center justify-between shadow-md'>
                                <div className='flex items-center'>
                                    <div className='w-16 h-16 mr-4'>
                                        <img src={item.image} alt={item.name} className='w-full h-full object-contain' />
                                    </div>
                                    <div>
                                        <h3 className='text-xl font-bold text-zinc-800'>{item.name}</h3>
                                        <p className='text-lg text-orange-500 font-semibold'>${item.price.toFixed(2)} x {item.quantity}</p>
                                    </div>
                                </div>
                                <p className='text-2xl font-bold text-zinc-800'>${(item.price * item.quantity).toFixed(2)}</p>
                            </div>
                        ))}
                    </div>

                    {/* Order Summary */}
                    <div className='lg:w-1/3 bg-zinc-200 p-6 rounded-xl h-fit shadow-xl'>
                        <h4 className='text-3xl font-bold mb-6 text-zinc-800 border-b pb-3 border-zinc-300'>Order Summary</h4>
                        <div className='flex justify-between text-xl mb-3'>
                            <span>Subtotal:</span>
                            <span className='font-semibold'>${calculateTotal().toFixed(2)}</span>
                        </div>
                        <div className='flex justify-between text-xl mb-8'>
                            <span>Shipping:</span>
                            <span className='font-semibold text-green-600'>FREE</span>
                        </div>
                        <div className='flex justify-between text-3xl font-bold text-orange-500 pt-3 border-t border-zinc-300'>
                            <span>Total:</span>
                            <span>${calculateTotal().toFixed(2)}</span>
                        </div>
                        <div className='mt-8'>
                            <Button content="Proceed to Checkout" />
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}

export default CartPage;
