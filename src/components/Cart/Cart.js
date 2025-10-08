import React, { useState, useContext } from 'react'
import Product from '../Product/Product'
import Category from '../Category/Category'
import Proty from '../Proty/Proty'
import Eslaircart from '../Eslaircart/Eslaircart'
import Article from '../Article/Article'
import Title from '../Title/Title'
import Contact from '../Contact/Contact'
import { GetProduct } from '../../contexts/GetProduct'


export default function Cart() {

  // let [kart, setKart] = useState([{id: 1, title: "قهوه ترک بومانو مقدار 12 گرم", is: true, dis: false, img: "./images/p1.png", price: 175000},])
  let pro = [
    { id: 1, title: "قهوه ترک بومانو مقدار 12 گرم", is: true, dis: false, img: "./images/p1.png", price: 175000 },
    { id: 2, title: "قهوه ترک بومانو مقدار 12 گرم", is: true, dis: 13, img: "./images/p2.png", price: 175000 },
    { id: 3, title: "قهوه ترک بومانو مقدار 12 گرم", is: true, dis: false, img: "./images/p3.png", price: 175000 },
    { id: 4, title: "قهوه ترک بومانو مقدار 12 گرم", is: true, dis: false, img: "./images/p4.png", price: 175000 },
    { id: 5, title: "قهوه ترک بومانو مقدار 12 گرم", is: false, dis: false, img: "./images/p4.png", price: 175000 },
    { id: 6, title: "قهوه ترک بومانو مقدار 12 گرم", is: true, dis: false, img: "./images/p3.png", price: 175000 },
    { id: 7, title: "قهوه ترک بومانو مقدار 12 گرم", is: true, dis: false, img: "./images/p2.png", price: 175000 },
    { id: 8, title: "قهوه ترک بومانو مقدار 12 گرم", is: true, dis: false, img: "./images/p1.png", price: 175000 },
  ]
  let protoo = [
    { id: 9, title: "قهوه ترک بومانو مقدار 12 گرم", is: true, dis: false, img: "./images/p5.png", price: 175000 },
    { id: 10, title: "قهوه ترک بومانو مقدار 12 گرم", is: true, dis: 10, img: "./images/p6.png", price: 175000 },
    { id: 11, title: "قهوه ترک بومانو مقدار 12 گرم", is: true, dis: false, img: "./images/p7.png", price: 175000 },
    { id: 12, title: "قهوه ترک بومانو مقدار 12 گرم", is: true, dis: false, img: "./images/p8.png", price: 175000 },
    { id: 13, title: "قهوه ترک بومانو مقدار 12 گرم", is: true, dis: false, img: "./images/p7.png", price: 175000 },
    { id: 14, title: "قهوه ترک بومانو مقدار 12 گرم", is: true, dis: false, img: "./images/p6.png", price: 175000 },
    { id: 15, title: "قهوه ترک بومانو مقدار 12 گرم", is: false, dis: false, img: "./images/p8.png", price: 175000 },
    { id: 15, title: "قهوه ترک بومانو مقدار 12 گرم", is: true, dis: false, img: "./images/p5.png", price: 175000 },
  ]
  let doc = [
    { id: 1, title: "طرز تهیه قهوه دمی با دستگاه اروپرس", img: "./images/blog-1.png" },
    { id: 2, title: "یک نوشیدنی پر انرژس و پر کالری برای شروع روز", img: "./images/blog-2.png" },
    { id: 3, title: "طرز تهیه یک فنجان قهوه زینو برزیلی", img: "./images/blog-3.png" },
    { id: 4, title: "طرز تهیه قهوه دالگونا", img: "./images/blog-4.png" },
  ]
  return (

    <div className='container '>
      <div className=''>
        <Title title={"جدید ترین محصولات"} subtitle={"فراوری شده از دانه قهوه"} subleft={"مشاهده همه محصولات "} />
      </div>
      <div>
        <div className='grid mx-auto mt-6 md:grid-cols-4 sm:grid-cols-3 grid-cols-2 gap-y-12 xl:px-48 justify-items-center'>
          {pro.map((prop) => (
            <Product {...prop} key={prop.id} />
          ))}
        </div>
      </div>
      <div className='flex justify-center items-center flex-col my-auto md:flex-row gap-y-7 md:gap-y-0 gap-x-8 mt-14'>
        <Category img={"./images/category-right.jpg"} title={"انواع قهوه"} subtitle={"ترکیبی و تک خاستگاه"} />
        <Category img={"./images/category-left.jpg"} title={"پودر های فوری"} subtitle={"نسکافه, هات چاکلت, ماسالا"} />
      </div>
      <div className='grid px-8 xl:px-48 grid-cols-3 items-center md:grid-cols-5 justify-center gap-8 mt-10'>
        <Proty img={"./images/category1.png"} title={"قهوه دمی اسپرسو"} />
        <Proty img={"./images/category2.png"} title={"لوازم جانبی و تجهیزات"} />
        <Proty img={"./images/category3.png"} title={"اسپرسو ساز"} />
        <Proty img={"./images/category4.png"} title={"پک تستسر قهوه"} />
        <Proty img={"./images/category5.png"} title={"قهوه ترک"} />
      </div>
      <div className=''>
        <Title title={"مطالب خواندنی"} subleft={"مشاهده همه مطالب"} />
        <div className='grid grid-cols-2 sm:grid-cols-3 mx-auto gap-y-5 items-center lg:grid-cols-4 pr-[8%] gap-[4%] xl:px-52'>
          {doc.map((arti) => (
            <Article {...arti} key={arti.id} />
          ))}
        </div>
      </div>

      <div>
        <div>
          <Title title={"پر فروش ترین قهوه ها"} subtitle={"پیشنهاد قهوه خورا..."} />
        </div>
        <div className='xl:px-52 gap-x-10'>
          <Eslaircart list={protoo} />

        </div>

      </div>
      <div className='mt-6'>
        <Contact />
      </div>
    </div>
  )


}
