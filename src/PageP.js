import React, { useContext } from 'react'
import { GetProduct } from './contexts/GetProduct'
import { useParams } from 'react-router-dom';
import { CiShoppingCart } from 'react-icons/ci'

export default function PageP() {
    let Context = useContext(GetProduct)
    let Proms = useParams()
    let OBJproduct = Context.All.find(obj => obj.id === +Proms.IdProduct)
    function AddCart() {
        Context.FindId(+Proms.IdProduct)
    }
    return (
        <>
 
            <div className='flex md:flex-row flex-col-reverse mb-80 mt-36 w-[94%] mx-auto'>
                <div>
                    <h1 className='text-5xl dark:text-orange-200 text-black font-Moraba-bold'>{OBJproduct.title}</h1>
                    <p className='text-xl dark:text-brown-300 mt-6 text-zinc-800 max-w-[500px]'>حتمی نام قهوه بومانو به گوشتان خورده است این قهوه با تکنیک های بروز دنیا براورده شده است تا تجربه دلنشین و دست نیافتنی را به مخاطب القا کند این قهوه دوازده گرمی انرژی یک ماه شمارا برای شما تامین میکند</p>
                    <button onClick={AddCart} className='w-56 mt-7 font-DemiBold text-orange-200 rounded-md h-10 hover:bg-blue-900 flex items-center justify-around bg-blue-800'> افزودن به سبد خرید <CiShoppingCart /></button>
                </div>
                <img className='max-w-[450px]' src={OBJproduct.img} alt="" />
            </div>
        </>
    )
}
