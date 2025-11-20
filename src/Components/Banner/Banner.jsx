import React from 'react'

const Banner = ({title,bgimage}) => {
  return (
    <div className='h-[50vh] mt-25 flex justify-center items-center bg-center bg-cover relative ' style={{backgroundImage:`url(${bgimage})`,backgroundSize:'cover',backgroundPosition:'center'}}> 
      <h2 className='text-5xl text-zinc-800 font-bold p-5 rounded-xl bg-white z-10'>{title}</h2>
      <div className='bg-black/50 absolute inset-0'>

      </div>
    </div>
  )
}

export default Banner
