import React from 'react'
import Hero from './Hero'
import Basket from './Basket'
import Products from './Products'
import Coupons from './Coupons'
import Header from './Header'

const Home = () => {
  return (
    <> 
        <Header/>
        <Hero />
        <Coupons />
        <Products />
        <Basket />
    </>

  )
}

export default Home
