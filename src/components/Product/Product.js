import React, { useState, useContext } from 'react'
import { CiShoppingCart, CiStar } from 'react-icons/ci'
import { GetProduct } from '../../contexts/GetProduct'
import { Link } from 'react-router-dom'

export default function Prodact(prop) {
  let { id, title, is, dis, img, price } = prop
  let Context = useContext(GetProduct)
  function Activ() {
    Context.FindId(id)
  }
  return (
    <div className='bg-white dark:bg-zinc-700 w-44 h-64 rounded-xl shadow-nomal'>
      <div className='relative h-[176px]'>
        {dis ? <span className='absolute bg-orange-300 rounded-3xl px-1.5 top-1.5 left-2.5'>{dis}%</span> : false}
        <img src={img} alt="coffee" />
      </div>
      <div className='px-3.5'>
        <h3 className='tracking-tighter dark:text-white cursor-pointer font-Medium text-sm'><Link to={`/Product/${id}`}>{title}</Link></h3>
        <div className='flex justify-between mt-3 items-center'>
          {dis ? <><span className='font-Medium text-[0.7rem] line-through text-red-500'>{price} تومان</span><span className='font-Medium text-xs text-emerald-300'>{prices()} تومان</span></> : <span className='font-Medium text-xs text-emerald-300'>{price} تومان</span>}

        </div>
        <div className='flex justify-between mt-2.5'>
          {is ? <CiShoppingCart onClick={Activ} className='cursor-pointer' /> : <span className='font-Medium text-xs text-red-500'>محصول موجود نیست</span>}
          {is &&
            <div className='flex text-sm text-yellow-700'>
              <CiStar />
              <CiStar />
              <CiStar />
              <CiStar />
              <CiStar />
            </div>}

        </div>
      </div>
    </div>
  )
  // const [InfoPrice, setInfoPrice] = useState(pSrice)
  // function infoPrice() {
  //   if (dis) {
  //     return <span className='font-Medium text-[0.7rem] text-red-500'>{price} تومان</span><span className='font-Medium text-xs text-emerald-300'>{prices()} تومان</span>
  //   }
  // }
  function prices() {
    if (dis) {
      return price - (price * dis / 100)
    } else {
      return price
    }
  }

}
