import React from 'react'
import { FaHeart, FaPlus } from 'react-icons/fa'
import Button from '../Button/button'
import { useCart } from '../CartProvider/CartProvider.jsx' // CORRECTED PATH
import ProductList from '../ProductList/ProductList.js' // Assuming you need this import for product IDs later

// I'm including ProductList import here as it might be needed for getting product IDs if you use this file in isolation.

// Assuming Cards is used like: <Cards product={product} />
const Cards = ({ product }) => { 
  const { id, image, name, price } = product; // Destructure product details
  const { toggleWishlist, isWishlisted, addToCart } = useCart();

  const isLiked = isWishlisted(id);

  return (
    <div className='bg-zinc-100 p-5 rounded-xl'>
        {/* heart div - now with click handler and dynamic color */}
      <div className='flex justify-between'>
        <button 
          onClick={() => toggleWishlist(product)} // Pass the whole product object
          className={`text-3xl transition-colors duration-300 ${isLiked ? 'text-red-500' : 'text-zinc-300 hover:text-red-400'}`}
        >
          <FaHeart/>
        </button>
        <button 
          onClick={() => addToCart(product)} // Add to Cart handler
          className='text-xl bg-linear-to-b from-orange-300 to-orange-500 text-white px-4 py-3 rounded-lg hover:to-orange-600 transition-all duration-300'
        >
          <FaPlus/>
        </button>
      </div>
      {/* card image  */}
      <div className='w-full h-50 '>
        <img src={image} className='w-full h-full object-contain' />
      </div>
      {/* content  */}
      <div className='text-center'>
        <h3 className='text-2xl'>{name}</h3>
        <p className='text-2xl font-bold mt-3 mb-3 '> ${price.toFixed(2)}</p>
        
        <Button content="Shop Now" />
      </div>
    </div>
  )
}

export default Cards