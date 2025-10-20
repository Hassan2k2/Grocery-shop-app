import Header from './components/Header';
import Hero from './components/Hero';
import Coupons from './components/Coupons.Jsx';
import Products from './components/Products';
import Basket from './components/Basket';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './components/Home';
import { Shop } from '@mui/icons-material';
import Register from './components/Authentication/Register';
import Signin from './components/Authentication/Signin';




function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Layout and nested pages */}
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="shop" element={<>This is shop page.</>} />
          <Route path="offers" element={<>This is offers page.</>} />
          <Route path="contact" element={<>This is contact page.</>} />
          <Route path="pages" element={<>This is pages.</>} />
        </Route>

        {/* Auth routes */}
        <Route path="/register" element={<Register />} />
        <Route path="/signin" element={<Signin />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;