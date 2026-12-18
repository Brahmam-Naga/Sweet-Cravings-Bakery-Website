import React from "react"
import {Link} from 'react-router-dom'
import './Navbar.css'
import {useNavigate} from 'react-router-dom'
import hero_cake from '../assets/hero-cake.jpg'
import nav_icon from '../assets/Nav_icon.png'
import cart_logo from '../assets/Backery_Cart_Delight.png'
function Navbar({cart})
{
    const navigate = useNavigate();
    function display()
    {
        const data = document.getElementById("links2").value;
        navigate(`product?Search=${data}`)
        console.log(data);
    }
    return (
        <>
            <nav className="navBar">
                <div className="icon">
                    <img src={nav_icon} alt="" />
                    <h2 className="icon_content">Sweet Cravings</h2>

                </div>
                <div className="navBar1">
                     <ul className="parent">
                    
                    <li className="Links1"><Link to="/home">Home</Link></li>
                    <li className="Links1"><Link to="/about">About</Link></li>
                    <li className="Links1"><Link to="/contact">Contact</Link></li>
                    <li className="Links1"><Link to="/product">Product</Link></li>
                    
                   <li className="InputButton"><input type="text" placeholder="Search"id="links2"/></li>
                   <button onClick={display}>Search</button>
                </ul>

                </div>
                <div className="navImage">
                <li className="Links12"><Link to="/product/cart"><img src={cart_logo} alt="" />{cart.length}</Link></li>

                </div>
               
                
                    
            </nav>
        </>
    )
}
export default Navbar;