import React from 'react'
import Banner from '../Banner/Banner'
import ProductList from '../ProductList/ProductList'
import Cards from '../Cards/Cards.jsx' // Added .jsx extension

const CategoryPage = ({title,bgimage , categories=[]}) => {

    let filteredItems = categories.includes('All')
    ? ProductList : ProductList.filter(item=>categories.includes(item.category))

    const renderProduct =filteredItems.map(product=>{
        return( 
            // PASS THE ENTIRE PRODUCT OBJECT
            <Cards key={product.id} product={product} /> 
        )
    })
  return (
    <div>
      <Banner title ={title } bgimage={bgimage}/>

      <div className='grid grid-cols-1 md:grid-cols-4 gap-9 py-20 max-w-[1400px] mx-auto px-10 '>
        {renderProduct}
      </div>
    </div>
  )
}

export default CategoryPage
