import { Swiper, SwiperSlide } from 'swiper/react';
import Prodact from '../Product/Product';
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';
import { Pagination, Navigation } from 'swiper/modules';
import "./Eslaircart.css"
export default function Eslaircart({list, onAddProduct}) {
    return (
        <>
        <div></div>
            <Swiper
                spaceBetween={50}
                slidesPerView={3}
                breakpoints={{
                    0: {
                      slidesPerView: 2,
                    },
                    400:{
                      slidesPerView:2,
                    },
                    639: {
                      slidesPerView: 3,
                    },
                    865:{
                      slidesPerView:4
                    },
                    1000:{
                      slidesPerView:4
                    },
                    1500:{
                      slidesPerView:4
                    },
                    1700:{
                      slidesPerView:4
                    }
                  }}
                pagination={{
                clickable: true,
                }}
                // loop={list.length > 1}
                
                modules={[Pagination, Navigation]}
                className="mySwiper gap-x-5"
            >
                {list.map((prod) => (
                    <SwiperSlide className='pri' key={Math.random()}><Prodact onAddProduct={onAddProduct} {...prod} /></SwiperSlide>
        
                ))}
        </Swiper>
        </>

    )
}