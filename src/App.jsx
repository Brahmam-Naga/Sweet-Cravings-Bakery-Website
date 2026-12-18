import { useState,useEffect} from 'react'
import  {BrowserRouter,Routes,Route} from 'react-router-dom'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import Home from './components/Home'
import Contact from './components/Contact'
import Product from './components/Product'
import About from './components/About'
import ErrorPage from './components/ErrorPage'
import Footer from './components/Footer'
import DisplayProducts from './components/DisplayProducts'
import Cart from './components/Cart'
// import './App.css'
import Navbar from './components/Navbar'
function App() {
  const [cart, setCart] = useState(()=>{
    return JSON.parse(localStorage.getItem('cart')) || [];
  }
    
  )
  useEffect(()=>{
    localStorage.setItem('cart',JSON.stringify(cart));
  },[cart])

  return (
    <>
    <BrowserRouter>
    <Navbar cart={(cart)}/>
    <Routes>
      <Route path="/" element={<Home/>}/>
    <Route path="/home" element={<Home/>}/>
    <Route path="/about" element={<About/>}/>
    <Route path="/contact" element={<Contact/>}/>
    
    <Route path="/product" element={<Product/>}>
    
    <Route index element={<DisplayProducts cart={cart} setCart={setCart}/>}/>
    <Route path=":categoryname" element={<DisplayProducts cart={cart} setCart={setCart}/>}/>
    </Route>
    <Route path="/product/cart" element={<Cart cart={cart} setCart={setCart}/>}/>
     <Route path="*" element={<ErrorPage/>}></Route> 
    
    </Routes>
    </BrowserRouter>
    <Footer/>
      
    </>
  )
}

export default App
