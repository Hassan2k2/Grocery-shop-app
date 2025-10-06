import Header from './components/Header';
import Hero from './components/Hero';
import Coupons from './components/Coupons.Jsx';
import Products from './components/Products';
import Basket from './components/Basket';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './components/Home';


function App() {
  return (
    <>
    <BrowserRouter>
    <Routes>
        <Route path='/' element={<Layout />}> 

          <Route index element={<Home />}></Route>
             <Route path='offers' element={<h1>Offers</h1>} />
              <Route path='shops' element={<h1>Shops</h1>} />
              <Route path='contacts' element={<h1>Contacts</h1>} />
        </Route>
     </Routes>   
    </BrowserRouter>




    <Header />
    <Hero />
    <Coupons />
    <Products />
    <Basket />
    </>
  );
}

export default App;