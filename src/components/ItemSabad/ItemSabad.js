import React, { useContext } from 'react'
import { RiDeleteBin2Line } from "react-icons/ri";
import { GetProduct } from '../../contexts/GetProduct';

export default function ItemSabad({ title, img, dis, price, id }) {
  let Context = useContext(GetProduct)
  function ReturnId() {
    Context.FindDilete(id)
  }
  return (
    <div className='flex'>
      <div className='w-[142px] h-[142px]'>
        <img src={img} alt="" />
      </div>
      <div className='m-2 flex flex-col py-1.5 justify-between'>
        <h3 className='cursor-pointer text-lg'>{title}</h3>
        {dis && <p className='text-blue-700'>{price * (dis / 100)} <span> تومان تخفیف </span></p>}
        <div>
          <div className='flex items-center justify-between'>
            <p>
              <b className='text-base'>{price}</b> <span className='text-xs'>تومان</span>
            </p>
            <RiDeleteBin2Line className='cursor-pointer' onClick={ReturnId} />
          </div>
        </div>
      </div>
      <div>

      </div>
    </div>
  )
}
