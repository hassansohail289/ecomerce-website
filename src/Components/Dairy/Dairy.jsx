import React from 'react'
import CategoryPage from '../CategoryPage/CategoryPage'
import BgDairy from '../../assets/dairy-banner.jpg'

const Dairy = () => {
  return (
    <div>
      {/* CategoryPage handles the logic of passing the product prop to Cards */}
      <CategoryPage title ="Dairy & Eggs" bgimage={BgDairy} categories={['Dairy']}/>
    </div>
  )
}

export default Dairy