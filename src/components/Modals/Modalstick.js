import React, { useContext } from 'react'
import { TiTick, TiTimes } from "react-icons/ti";
import { GetProduct } from '../../contexts/GetProduct';

export default function Modal() {
  let Context = useContext(GetProduct)
  return (
    <div className={`${Context.Modal ? "flex" : "hidden"} transition-all duration-1000 -translate-x-10 fixed bg-white dark:bg-zinc-900 z-50 px-3 items-center justify-between bottom-16 -right-5 sm:right-9 w-80 md:w-96 h-16 border-b-4 ${Context.ModeModal ? 'border-green-500' : "border-red-500"}`}>
      <div className={`flex justify-center items-center text-2xl rounded-full w-7 h-7 ${Context.ModeModal ? 'bg-green-500' : 'bg-red-500'}`}>{Context.ModeModal ? <TiTick /> : <TiTimes />}</div>
      <div className='font-Medium text-sm md:text-base text-black dark:text-white'>{Context.TextModal}</div>
    </div>
  )
}
