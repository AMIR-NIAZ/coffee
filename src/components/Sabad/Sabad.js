import React, { useContext, useEffect, useState } from 'react'
import { GetProduct } from '../../contexts/GetProduct'
import { MdRemoveShoppingCart } from "react-icons/md";
import ItemSabad from '../ItemSabad/ItemSabad';
import "./Sabad.css"

export default function Sabad() {
  let Context = useContext(GetProduct)
  const [AllPrice, setAllPrice] = useState(0)
  let pres = 0
  Context.Karts.forEach(pro => {
    pres -= pro.dis
    pres += pro.price
  })
  console.log(pres);

  console.log(pres);

  if (Context.Karts.length !== 0) {

    return (
      <div className='flex flex-col'>
        <div className='flex mt-1.5 mr-2.5'>
          <span className='self-end text-slate-600'>{Context.Karts.length} مورد</span>
        </div>
        <div className=''>
          {Context.Karts.map((Product) => (
            <ItemSabad {...Product} key={Product.id} />

          ))}
        </div>
        <span className='w-[86%] mt-4 self-center h-0.5 rounded-2xl bg-slate-400'></span>
        <div className='flex items-center justify-between px-6 h-16'>
          <p>{pres} تومان</p>
          <button className='border-0 transition-all duration-200 text-white bg-sky-800 py-2 px-3 rounded-xl hover:bg-sky-900'>ثبت سفارش</button>
        </div>
      </div>
    )
  } else {
    return (
      <div className='flex items-center justify-center h-full flex-col gap-y-3'>
        <MdRemoveShoppingCart className='text-blue-600 text-6xl' />
        <h3 className='text-xl font-DemiBold'>محصولی در سبد خرید یافت نشد</h3>
      </div>
    )
  }
}