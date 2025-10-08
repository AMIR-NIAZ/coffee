import React, { useState, useEffect } from 'react'
import './ENav.css'
import Sabad from '../Sabad/Sabad'
import { CiDark, CiLight, CiMenuBurger, CiShoppingCart, CiLogout } from "react-icons/ci"
import { TiTimes } from "react-icons/ti";
import { IoPersonCircleSharp } from "react-icons/io5";

export default function ENav() {
  const [tem, setTem] = useState(localStorage.theme)
  const [Meno, setMeno] = useState(false)
  const [SubMeno, setSubMeno] = useState(false)
  const [Cart, setCart] = useState(false)
  useEffect(() => {
    if (localStorage.theme == "dark") {
      document.documentElement.classList.add("dark");
      document.body.classList.add("bg-zinc-800");
    } else {
      document.documentElement.classList.remove("dark");
      document.body.classList.remove("bg-zinc-800");
    }
  }, [tem])
  function Chenlg() {
    setSubMeno(false)
    setCart(true)
  }
  let All = [
    { id: 1, title: "قهوه ترک بومانو مقدار 12 گرم", is: true, dis: false, img: "/images/p1.png", price: 175000 },
    { id: 2, title: "قهوه ترک بومانو مقدار 12 گرم", is: true, dis: 13, img: "/images/p2.png", price: 175000 },
    { id: 3, title: "قهوه ترک بومانو مقدار 12 گرم", is: true, dis: false, img: "/images/p3.png", price: 175000 },
    { id: 4, title: "قهوه ترک بومانو مقدار 12 گرم", is: true, dis: false, img: "/images/p4.png", price: 175000 },
    { id: 5, title: "قهوه ترک بومانو مقدار 12 گرم", is: false, dis: false, img: "/images/p4.png", price: 175000 },
    { id: 6, title: "قهوه ترک بومانو مقدار 12 گرم", is: true, dis: false, img: "/images/p3.png", price: 175000 },
    { id: 7, title: "قهوه ترک بومانو مقدار 12 گرم", is: true, dis: false, img: "/images/p2.png", price: 175000 },
    { id: 8, title: "قهوه ترک بومانو مقدار 12 گرم", is: true, dis: false, img: "/images/p1.png", price: 175000 },
    { id: 9, title: "قهوه ترک بومانو مقدار 12 گرم", is: true, dis: false, img: "/images/p5.png", price: 175000 },
    { id: 10, title: "قهوه ترک بومانو مقدار 12 گرم", is: true, dis: 10, img: "/images/p6.png", price: 175000 },
    { id: 11, title: "قهوه ترک بومانو مقدار 12 گرم", is: true, dis: false, img: "/images/p7.png", price: 175000 },
    { id: 12, title: "قهوه ترک بومانو مقدار 12 گرم", is: true, dis: false, img: "/images/p8.png", price: 175000 },
    { id: 13, title: "قهوه ترک بومانو مقدار 12 گرم", is: true, dis: false, img: "/images/p7.png", price: 175000 },
    { id: 14, title: "قهوه ترک بومانو مقدار 12 گرم", is: true, dis: false, img: "/images/p6.png", price: 175000 },
    { id: 15, title: "قهوه ترک بومانو مقدار 12 گرم", is: false, dis: false, img: "/images/p8.png", price: 175000 },
    { id: 15, title: "قهوه ترک بومانو مقدار 12 گرم", is: true, dis: false, img: "/images/p5.png", price: 175000 },
  ]
  return (
    <nav className='fixed top-0 md:top-9 z-50 right-0 left-0'>
      <div id='meno-nav' className='flex backdrop-blur-[6px] md:w-[90%] bg-white dark:bg-zinc-900 dark:md:bg-black/50 md:bg-black/50 mx-auto h-[70px] md:h-24 md:rounded-3xl'>
        <section className='flex w-full justify-between items-center'>
          <div className='flex lg:gap-x-9 gap-x-5 items-center w-full justify-between pl-5'>
            <div>
              <img className='w-[51px] ml-4 mr-10 h-[49px]' src="/images/app-logo.png" alt="" />
            </div>
            <div className={`${Meno ? "-right-[45px] bg-white dark:bg-zinc-700" : "-right-[280px]"} fixed flex md:justify-between md:w-full mr-4 font-Dana lg:text-lg text-[16px] xl:text-2xl text-black md:text-gray-300 tracking-tightest -top-[41px] -right-[180px] flex-col h-[110vh] pr-12 md:h-[28px] md:p-0 md:bg-transparent md:flex-row md:static`}>


              <ul className="w-[180px] mt-10 md:m-0 md:w-full flex flex-col md:flex-row lg:gap-x-9 gap-x-6 child-hover:text-orange-200">
                <div className={`flex md:hidden pb-1.5 border-b border-gray-500 dark:border-gray-900 justify-between my-2 items-center child-hover:text-orange-200 font-Dana lg:text-lg text-[1xl:text-2xl text-black md:text-gray-300 tracking-tightest md:h-[28px] md:p-0 md:bg-transparent md:flex-row md:static`}>
                  <img src="/svgs/app-logo.svg" />
                  <TiTimes onClick={sideMeno} className='text-xl text-black' />
                </div>
                <li className='font-medium text-orange-200'><a href="#">صفحه اصلی</a></li>
                <li className='relative group transition-all'>
                  <a href="#" onClick={() => SubMeno ? setSubMeno(false) : setSubMeno(true)}>فروشگاه</a>
                  <ul className={`${SubMeno && Meno ? "static opacity-100 visible my-2.5" : "absolute invisible hidden opacity-0"} mr-4 child-hover:text-orange-200 md:absolute pt-0 shadow-nomal right-0 child:transition-all child:block transition-all duration-200 t-[30px] md:opacity-0 md:invisible md:group-hover:block md:group-hover:opacity-100 md:group-hover:visible md:w-52 text-zinc-700 md:bg-white md:border-t-[3px] md:border-t-orange-300 md:rounded-3xl md:p-6 space-y-4 child:text-sm dark:bg-zinc-700 child:dark:text-white`}>
                    <a href="#">قهوه ویژه</a>
                    <a href="#">ویژه در سطح جهانی</a>
                    <a href="#">قهوه درجه یک</a>
                    <a href="#">ترکیبات تجاری</a>
                    <a href="#">کپسول قهوه</a>
                    <a href="#">قهوه زینو برزیلی</a>
                  </ul>
                </li>
                <li><a href="#">دیکشنری</a></li>
                <li><a href="#">بلاگ</a></li>
                <li><a href="#">درباره ما</a></li>
                <li><a href="#">تماس با ما</a></li>
              </ul>
              <div className='flex text-orange-200 font-Dana items-start md:items-center justify-between  gap-3 flex-col-reverse md:flex-row lg:gap-x-10 tracking-tightest'>
                <div className='flex gap-x-3 lg:gap-x-5'>
                  <div className='group relative'>
                    <CiShoppingCart onClick={() => {Cart ? setCart(false) : !SubMeno ? setCart(true) : Chenlg()}} className='size-6 lg:size-7 cursor-pointer' />
                    <div className={`${Cart && Meno ? "static opacity-100 visible" : "absolute invisible opacity-0"} shadow-nomal px-2 overflow-y-scroll absolute transition-all duration-200 -right-4 md:-right-80 md:left-0 md:t-[30px] w-[260px] md:w-[350px] h-64 md:h-72 md:opacity-0 md:invisible md:group-hover:opacity-100 md:group-hover:visible text-zinc-700 bg-white border-t-[3px] border-t-orange-300 rounded-3xl text-base dark:bg-zinc-700 
                          dark:text-white`}>
                      <Sabad Allpro={All} />
                    </div>
                  </div>
                  <div id='tem-clicker' onClick={() => temClick()} className='cursor-pointer'>
                    {tem == "dark" ? <CiDark className='size-6 lg:size-7' /> : <CiLight className='size-6 lg:size-7' />}
                  </div>
                </div>
                <span className='block w-36 h-0.5 md:w-px md:h-14 bg-white/20'></span>
                <div>
                  <a href="#" className='flex text-sm w-[95px] lg:w-[135px] items-center lg:text-xl gap-x-2.5'>
                    <CiLogout />
                    ورود | عضویت
                  </a>
                </div>
              </div>
            </div>
            <CiMenuBurger onClick={sideMeno} className='block dark:text-white text-black
           text-4xl w-12 cursor-pointer h-10 md:hidden' />
          </div>

        </section>
      </div>

    </nav>
  )
  function sideMeno() {
    Meno ? setMeno(false) : setMeno(true)

  }
  function temClick() {
    if (localStorage.theme === "dark") {
      document.documentElement.classList.remove("dark");
      document.body.classList.remove("bg-zinc-800");
      localStorage.theme = "light";
      setTem(localStorage.theme)
    } else {
      document.documentElement.classList.add("dark");
      document.body.classList.add("bg-zinc-800");
      localStorage.setItem("theme", "dark");
      setTem(localStorage.theme)
    }

  }
}
