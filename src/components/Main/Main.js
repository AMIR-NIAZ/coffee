import React, { useContext, useState } from 'react';
import { GetProduct } from '../../contexts/GetProduct.js'
import Cart from "../Cart/Cart.js"
import Proty from '../Proty/Proty.js';
export default function Main() {

  return (
    <main className=''>
      <section className='relative w-full'>
        <picture className='-z-50 w-[1920px]'>
          <source className='w-[1920px]' media="(max-width: 768px)" srcset="./images/headerBgMobile.webp" />
          <source className='w-[1920px]' media="(min-width: 769px)" srcset="./images/headerBgDesktop.png" />
          <img className='w-[1920px]' src="./images/headerBgMobile.webp" alt="تصویر پیش‌فرض" />
        </picture>

        <div className='absolute text-white top-28 right-10 md:right-auto xl:left-20 lg:left-24 md:left-16 sm:top-32 md:top-36 lg:top-44 xl:top-64'>
          <h2 className='font-Moraba-bold text-3xl md:text-4xl lg:text-6xl mb-3'>قهوه عربيكا تانزانيا</h2>
          <span className='font-Moraba-Ligh text-xl md:text-3xl lg:text-5xl'>یک فنجان بالانس!</span>
          <span className='sm:block w-[100px] h-0.5 my-8 bg-orange-300'></span>
          <p className='max-w-[460px] hidden sm:block font-Dana text-base md:text-lg lg:text-2xl '>قطعا نام آشنای عربیکا را شنیده اید عربیکا یکی از گونه های قهوه است که در نواحی مختلف کمربند قهوه کشت میشود.</p>
        </div>
      </section>
      <div className='flex absolute left-1 mt-5 -z-50 justify-end pl-4'>
        <img className='h-96 hidden sm:block' src="./images/body-bg.png" alt="cofi" />
      </div>
      <Cart></Cart>
      <div>

      </div>
    </main>
  )
}
