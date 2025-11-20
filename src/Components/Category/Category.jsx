import React from 'react'
import Heading from '../Heading/Heading'
import FruitsCat from '../../assets/fruits-and-veggies.png'
import SeaFoodCat from '../../assets/meat-and-seafood.png'
import DairyCat from '../../assets/dairy-and-eggs.png'
import { Link } from 'react-router-dom'

const category = [
  {
    id: 1,
    title: 'Fruits & Veggies',
    description:
      'Fresh, organic produce sourced daily from local farms. Explore a wide range of seasonal fruits and crisp vegetables.',
    image: FruitsCat,
    path:'/Fruits'
  },
  {
    id: 2,
    title: 'Dairy and Eggs',
    description:
      'Wholesome dairy products and free-range eggs. From creamy milk and yogurt to artisanal cheeses.',
    image: DairyCat,
    path:'/Dairy'
  },
  {
    id: 3,
    title: 'Meat and Seafood',
    description:
      'High-quality, responsibly sourced meat and seafood. Choose from fresh cuts, marinated options, and more.',
    image: SeaFoodCat,
    path:'/SeaFood' 
  },
]

const Category = () => {
  return (
    <section className='py-20 max-w-[1400px] px-10 mx-auto'>
      <div className='mb-16'>
        <Heading highlight="Shop" Heading=' By Category' />
      </div>

      <div className='grid grid-cols-1 md:grid-cols-3 gap-10'>
        {category.map((card) => (
          <div
            key={card.id}
            className='bg-zinc-100 rounded-xl overflow-hidden shadow-md hover:shadow-lg transition-all duration-300 flex flex-col items-center text-center p-8'
          >
            <div className='w-full h-[200px] flex justify-center items-center mb-6 -mn-10'>
              <img
                src={card.image}
                alt={card.title}
                className='max-h-[180px] object-contain'
              />
            </div>

            <h3 className='text-zinc-800 text-2xl font-bold mb-3'>{card.title}</h3>
            <p className='text-zinc-600 mb-6'>{card.description}</p>
            <Link to ={card.path}className='bg-linear-to-b from-orange-400 to-orange-500 text-white px-8 py-3 rounded-lg text-lg hover:scale-105 hover:to-orange-200 transition-all-duration-300 cursor-pointer'>See All</Link>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Category
