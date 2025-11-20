import React from 'react'
import Grocery from '../../assets/grocery.png'
import Button from '../Button/button'
const hero = () => {
  return (
    <section>
        <div className='max-w-[1400px] mx-auto px-10 flex items-center md:pt-40 pt-25 min-h-screen md:flex-row flex-col'>
            {/* Hero content  */}
            <div className='flex-1'>

              <span className='bg-orange-100 text-orange-500 text-lg  px-5 py-2 rounded-full'>Export Best Quality ...</span>
              <h1 className='md:text-7xl/20 text-3xl/10 font-bold  mt-4'> Tasty Organic <span className='text-orange-500'>Fruits</span> and <span className='text-orange-500' >Vegies </span > <br />  In Your City  </h1>  
              <p className='md:text-2xl text-xl max-w-[530px] mt-5 mb-10 '> Bred for a High Content of benefecial substances . Our products are all fresh and healthy </p>
              <Button content='Shop Now'/>

            </div>
            {/* Hero image */}
            <div className='flex-1'>
                <img src={Grocery} alt="hero image" />
            </div>

        </div>
    </section>
  )
}

export default hero
