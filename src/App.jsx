import {Routes,Route} from 'react-router-dom'
import Home from './pages/Home'
import About from './pages/About'
import CorporateGifts from './pages/CorporateGifts'
import NotFound from './pages/NotFound'
import ProductDetails from './pages/ProductDetails'
import Cart from './pages/Cart'
import Shop from './pages/Shop'
import OrderConfirmation from './pages/OrderConfirmation'
import Checkout from './pages/Checkout'
import Contact from './pages/Contact'




function App(){
  return(
   <Routes>
    <Route path="" element={<Home/>} />
    <Route path="/About" element={<About />} />
    <Route path="/Shop" element={<Shop />} />
    <Route path="/corporate-gifts" element={<CorporateGifts />} />
    <Route path="/*" element={<NotFound />} />
    <Route path="/OrderConfirmation" element={<OrderConfirmation />} />
    <Route path="/product/:id" element={<ProductDetails />} />
    <Route path="/Cart" element={<Cart />} />
    <Route path="/Checkout" element={<Checkout />} />
    <Route path="/contact" element={<Contact/>} />
   
   </Routes>
  )
}
export default App