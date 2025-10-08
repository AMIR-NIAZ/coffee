import React from 'react';
import { VscDash } from "react-icons/vsc";
const Footer = () => {
  return (
    <footer className="bg-white dark:bg-zinc-900 text-gray-900 dark:text-white p-6">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:w-[100%] md:flex-row justify-between items-center">
          <div className="mb-4 md:mb-0">
            <div className='flex gap-x-2'>
                <img className='inline-block'  src="/svgs/app-logo.svg" />
                <img className='inline-block' src="/svgs/app-logo-type.svg" alt="" />
            </div>
            <p className="text-sm max-w-[450px] font-Medium leading-7 mt-5">ما برانیم تا با پیشرو بودن در فرآیند تولید نوع و کیفت محصول خدمات و توزيع الگویی برای تولید کنندگان ایرانی باشید و به مرجع فرهنگ قهوه در ایران 
تبدیل شویم می بنداریم که نظر مردم ایران و منطقه باید نسبت به کالای ایرانی 
بهبود یابد و در این راستا با اشتیاق می کوشیم. </p>
          </div>
          <div className="w-360">
            <h3 className='text-xl self-start text-right font-DemiBold mb-3'>در تماس باشیم</h3>
            <div className='flex justify-between'>
            <ul className='space-y-2 list-disc'>
                <li href="#" className="hover:text-gray-700 dark:hover:text-gray-300">لینک ۱</li>
                <li href="#" className="hover:text-gray-700 dark:hover:text-gray-300">لینک ۲</li>
                <li href="#" className="hover:text-gray-700 dark:hover:text-gray-300">لینک ۳</li>
                <li href="#" className="hover:text-gray-700 dark:hover:text-gray-300">لینک 4</li>
            </ul>

            <ul className='space-y-2 list-disc'>
                <li href="#" className="hover:text-gray-700 dark:hover:text-gray-300">لینک ۱</li>
                <li href="#" className="hover:text-gray-700 dark:hover:text-gray-300">لینک ۲</li>
                <li href="#" className="hover:text-gray-700 dark:hover:text-gray-300">لینک ۳</li>
                <li href="#" className="hover:text-gray-700 dark:hover:text-gray-300">لینک 4</li>
            </ul>
            </div>
          </div>
        </div>
        <div className="border-t border-gray-500 dark:border-gray-700 mt-6 pt-6 text-center">
          <p className="text-sm font-Dana">© {new Date().getFullYear()} GOLDEN COFFEE تمامی حقوق محفوظ است.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;