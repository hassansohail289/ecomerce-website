import React from 'react'
import CategoryPage from '../CategoryPage/CategoryPage'
import BgSeaFood from '../../assets/seafood-banner.jpg'

const SeaFood = () => {
  return (
    <div>
      {/* CategoryPage handles the logic of passing the product prop to Cards */}
      <CategoryPage title="Meat & SeaFood" bgimage={BgSeaFood} categories={['SeaFood', 'Meat']}/>
    </div>
  )
}

export default SeaFood