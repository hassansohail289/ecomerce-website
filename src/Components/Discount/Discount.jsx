import React from 'react'
import Button from '../Button/button'
import FreshFruits from '../../assets/fresh-fruits.png'

const Discount = () => {
    return (
        <section className=' bg-zinc-100 ' style={{backgroundImage:`url(${FreshFruits})`, backgroundRepeat:'no-repeat', backgroundPosition:'right', backgroundSize:'contain'}}>
            <div className=' md:bg-transparent  bg-zinc-100 flex  md:flex-row flex-col max-w-[1400px] mx-auto px-10 py-10'>
                <span className='md:text-9xl text-5xl font-bold text-orange-500 transform md:-rotate-90 h-fit  md:self-center'>20%</span>
                <div className='max-w-[700]px'>
                    <h3 className=' text-4xl md:text-7xl text-zinc-800 font-bold'>First Order Discount</h3> 
                    <p className='text-zinc-600 my-6'>Enjoy an exclusive first order discount on our grocery website! Shop fresh essentials and save big on your first purchase. Fast delivery and quality guaranteed.

</p>
                      <Button content ="Get A discount"/> 
                </div>

                 
                 
            </div>
        </section>
    )
}

export default Discount
