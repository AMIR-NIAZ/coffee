import React from 'react'

export default function Proty({img, title}) {
  return (
    <div className='w-[110px] flex justify-center flex-col items-center'>
        <a href="#">
            <img src={img} alt="coffee" />
        </a>
      <h3 className='font-Dana text-lg dark:text-white tracking-tighter text-center mt-2.5'>{title}</h3>
    </div>
  )
}
