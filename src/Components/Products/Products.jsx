import React, { useState } from 'react'
import Heading from '../Heading/Heading'
import ProductList from '../ProductList/ProductList'
import Cards from '../Cards/Cards.jsx' // Added .jsx extension
import Button from '../Button/button'
import { Link } from 'react-router-dom' 

const Products = () => {

  const categories = ['All', 'Fruits', 'Vegetables', 'Dairy', 'SeaFood']
  const [activeTab, setAvtiveTab] = useState('All')
  
  let filteredItems = activeTab ==='All'
  ? ProductList : ProductList.filter(item=>item.category===activeTab);


  const renderCards = filteredItems.slice(0,8).map(product => {
    return (
      // PASS THE ENTIRE PRODUCT OBJECT
      <Cards key={product.id} product={product}/>
    )
  })



  return (
    <section>
      <div className='max-w-[1400px] mx-auto px-10 py-20 '>
        <Heading highlight="Our" Heading=" Product" />

        {/* Tabs */}

        <div className='flex gap-3 justify-center mt-10 flex-wrap'>
          {categories.map(category => {
            return (
              <button key={category} className={`px-5 py-2 text-lg rounded-lg cursor-pointer ${activeTab === category ? 'bg-orange-500 text-white' : 'bg-zinc-100'}`}
                onClick={() => setAvtiveTab(category)}>
                {category}
              </button>
            )
          })}
        </div>
        {/* product listing */}

        <div className='grid  grid-cols-1 md:grid-cols-4 gap-9 mt-15'>
          {renderCards}
        </div>

        <div className='flex justify-center mt-10 '>
           <Link to="/AllProducts" className='bg-linear-to-b from-orange-400 to-orange-500 text-white px-8 py-3 rounded-lg text-lg hover:scale-105 hover:to-orange-200 transition-all-duration-300 cursor-pointer'>View All</Link>
        </div>
          
        


      </div>
    </section>
  )
}

export default Products
