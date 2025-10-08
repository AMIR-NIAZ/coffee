import React from 'react'

export default function Category({img, title, subtitle}) {
  return (
    <a href='#' className='w-[340px] sm:w-[400px] rounded-lg relative'>
      <img className='rounded-lg' src={img} alt="" />
      <h3 className='absolute text-3xl top-10 right-5 font-DemiBold text-white'>{title}</h3>
      <h4 className='absolute text-base top-20 right-5 font-DemiBold text-white'>{subtitle}</h4>
    </a>
  )
}
