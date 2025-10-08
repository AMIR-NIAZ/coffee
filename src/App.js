import React, { useState, useEffect } from 'react'
import Header from './components/Header/Header'
import Main from './components/Main/Main'
import Footer from './components/Footer/Footer'
import { GetProduct } from "./contexts/GetProduct"
import Modalstick from "./components/Modals/Modalstick"
import {BrowserRouter, Routes, Route} from "react-router-dom";
import PageP from './PageP'

export default function App() {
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
  const [Karts, setKaets] = useState([])
  const [Modal, setModal] = useState()
  const [TextModal, setTextModal] = useState()
  const [ModeModal, setModeModal] = useState()
  useEffect(() => {
    const ItemLocal = localStorage.getItem("Carts")
    console.log(ItemLocal);
    setKaets(JSON.parse(ItemLocal))
  }, [])
  function FindId(Id) {
    const isInCart = Karts.some((item) => item.id === Id);
    if (!isInCart) {
      let Finded = All.find(product => Id === product.id)
      setKaets((Kartp) => {
        return [...Kartp, Finded]
      })
      setTextModal("محصول به سبد خرید اضافه شد")
      setModeModal(true)
      setModal(true)
      setTimeout(() => {
        setModal(false)
      }, 3000);

    } else {
      modulFalseAddtocart()
      setTimeout(() => {
        setModal(false)
      }, 3000);
    }
  }

  function FindDilete(Id) {
    setKaets(prevKart => {
      return prevKart.filter(product => product.id !== Id)
    })
  }
  function modulTrueAddtocart() {
    setTextModal("محصول به سبد خرید اضافه شد")
    setModeModal(true)
    setModal(true)
  }
  function modulFalseAddtocart() {
    setTextModal("محصول قبلا به سبد خرید اضافه شده است")
    setModeModal(false)
    setModal(true)
  }
  useEffect(() => {
    console.log(Karts);
    localStorage.setItem("Carts", JSON.stringify(Karts))
    console.log(Karts);
  }, [Karts])


  return (
    <>
      <GetProduct.Provider value={{
        All,
        FindId,
        Karts,
        FindDilete,
        Modal,
        TextModal,
        ModeModal,

      }}>
        <Header />
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Main />} />
            <Route path="/Product/:IdProduct" element={<PageP />} />
            <Route path="*" element={"404"} />
          </Routes>
        </BrowserRouter>
        <Modalstick />
        <Footer />
      </GetProduct.Provider>
    </>
  )

}
