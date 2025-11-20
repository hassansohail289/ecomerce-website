import React from 'react'
import CategoryPage from '../CategoryPage/CategoryPage'
import Bgfruits from '../../assets/fruits-and-veggies.png'
const Fruits = () => {
  return (
    <div>
      {/* CategoryPage handles the logic of passing the product prop to Cards */}
      <CategoryPage title ="Fruits & Veggies" bgimage={Bgfruits} categories={['Fruits', 'Vegetables']}/>
    </div>
  )
}

export default Fruits