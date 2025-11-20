import React from 'react'

const Heading = (props) => {
  return (
    <section>
        <div className='py-20'>
            <div className='w-fit mx-auto'>
            <h2 className='md:text-5xl  text-[2rem] font-bold'><span className='text-orange-500'>{props.highlight}</span>{props.Heading} </h2>
            <div className='w-34 h-1 bg-orange-300 md:mt-6 mt-4 ml-auto'></div>
        </div>
        </div>
    </section>
 
  )
}

export default Heading
