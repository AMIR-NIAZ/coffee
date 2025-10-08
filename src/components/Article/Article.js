import React from 'react'

export default function Article({title, img}) {
  return (
    <article className=' bg-white shadow-nomal dark:bg-zinc-700 p-2 w-40 h-52 md:w-48 rounded-xl'>
      <img className='rounded-xl rounded-bl-3xl' src={img} alt="" />
      <a href='#' className='font-Medium inline-block max-w-32 mt-3'>{title}</a>
    </article>
  )
}
