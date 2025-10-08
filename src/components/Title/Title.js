import React from 'react'
import { GoChevronLeft } from 'react-icons/go'

export default function Title({title, subtitle, subleft}) {
  return (
    <div>
        <div className='flex justify-between items-center px-5 xl:px-52 mt-14 mb-7'>
            <div>
                <h2 className='text-zinc-900 font-Moraba-bold text-xl sm:text-3xl dark:text-white'>{title}</h2>
                <h3 className='text-sm sm:text-lg font-Moraba-Light  dark:text-white'>{subtitle}</h3>
            </div>
            <div className='flex self-end text-sm sm:text-base font-Moraba-Regular cursor-pointer text-yellow-600 items-center'>
                <span>{subleft}</span>
                {subleft ? <GoChevronLeft /> : ""}
            </div>
        </div>
    </div>
  )
}
