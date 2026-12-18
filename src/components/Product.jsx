import React from 'react'
import {useState} from 'react'
import {Link} from 'react-router-dom'
import {Outlet} from 'react-router-dom'
import './Product.css'
function Product() {

  return (
    <>
    
        <nav className="NavigationBar">
          <ul className="linkTags">
            <li className="links2"><Link to="cakes">Cakes</Link></li>
            <li className="links2"><Link to="burgers">Burgers</Link></li>
            <li className="links2"><Link to="donuts">Donuts</Link></li>
            <li className="links2"><Link to="pizza">Pizza</Link></li>
          </ul>
          <Outlet/>
        </nav>
        
    </>
  )
}

export default Product
