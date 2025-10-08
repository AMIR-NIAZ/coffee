import React from 'react'
export default function Contact() {
  return (
    <div className='xl:px-56 flex items-center flex-col md:flex-row'>
      <img src="./images/contact.png" className='w-64' />
      <div className='mt-2 mr-5'>
        <h1 className='text-3xl font-Moraba-bold dark:text-white'>یکی از بهترین قهوه ها ! </h1>
        <h3 className='text-xl font-Moraba-Regular mt-2 dark:text-white'>كيفيت قهوه را از ما بخواهید ...</h3>
        <span className='inline-block text-3xl my-2 font-DemiBold dark:text-white'>...</span>
        <p className='font-DemiBold dark:text-white'>فضای گرم و دنج ما را احساس کنید جایی که همه میتوانند قهوه معطری پیدا کنند و دسرهای خوشمزه ما را که کاملاً با قهوه داغ همراه شده است امتحان کنند فضای داخلی شیک و کارکنان خوش برخورد ما روز شما را می سازد </p>
      </div>
    </div>
  )
}
