import React from 'react'
import './Home.css'
import hero_image from '../assets/hero-cake.jpg'
import cake from '../assets/offer_cake.png'
import Home_image from '../assets/Home_imag.png'
import head_image from '../assets/head-image.png'
import cupcake from '../assets/cupcakes.png'
function Home() {
   
  
  return (
   <>
        <section className="hero">
          <div className="hero-content">
            <p className="tagline">FRESHLY BAKED WITH LOVE</p>
            <h1>Taste the <span>Happiness</span>
            <br/>in Every Bite!
            </h1>
            <p className="hero-description">
              Discover delicious cakes, fresh breads,
              <br/>pastries and sweet treats made with love.
              </p>
               <button className="order-btn">
                        Explore Our Menu →
                    </button>

          </div>
          <div className="hero-image">
            <img
                        src={head_image}
                        alt="Fresh bakery products"
                    />
          </div>
        </section>
        <section className="categories">
          <h2 className="catego">Explore Our Categories</h2>
          <p>Something delicious for everyone</p>
          <div className="category-container">
            <div className="category-card">
              <img src="https://images.unsplash.com/photo-1606890737304-57a1ca8a5b62?w=500" alt="Cake"/>
                        <h3>Delicious Cakes</h3>

            </div>
            <div className="category-card">
              <img src="https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=500" alt="Pastries"/>
                        <h3>Fresh Pastries</h3>
              </div>
              <div className="category-card">
                                        <img src="https://images.unsplash.com/photo-1586444248902-2f64eddc13df?w=500" alt="Bread"/>
                        <h3>Fresh Breads</h3>
              </div>
              <div className="category-card">
                <img src="https://images.unsplash.com/photo-1551106652-a5bcf4b29ab6?w=500" alt="Donuts"/>
                        <h3>Sweet Donuts</h3>


              </div>
              <div className="category-card">
                <img src="https://images.unsplash.com/photo-1499636136210-6f4ee915583e?w=500"alt="cookies"/>
                        <h3>Cookies</h3>


              </div>
              <div className="category-card">
                <img src="https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=500"alt="pizza"/>
                        <h3>Pizza</h3>


              </div>
              <div className="category-card">
    <img
        src="https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=500"
        alt="Burgers"
    />
    <h3>Tasty Burgers</h3>
</div>
<div className="category-card">
    <img
        src={cupcake}
        alt="Ice Cream"
    />
    <h3> creamy Ice Creams</h3>
</div>
          </div>

        </section>
        <section className="bestsellers">
          <h2 className='best'>Our Best Sellers</h2>
          <p className="section-desc">Customer favourities, baked fresh for you</p>
          <div className="product-container">
            <div className="product-card">
              <img src="https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=500" alt="Chocolate cake"/>
                        <h3 style={{textAlign:"center"}}>Chocolate Cake</h3>
                        <p style={{textAlign:"center"}}>Rich chocolate and creamy goodness</p>
                        <h4 style={{textAlign:"center"}}>₹499</h4>
                        <button>Add to Cart</button>

            </div>
            <div className="product-card">
              <img src="https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=500" alt="Croissant"/>
                        <h3 style={{textAlign:"center"}}>Butter Croissant</h3>
                        <p style={{textAlign:"center"}}>Soft, crispy and buttery</p>
                        <h4 style={{textAlign:"center"}}>₹120</h4>
                        <button>Add to Cart</button>

            </div>
            <div className="product-card">
               <img src="https://images.unsplash.com/photo-1486427944299-d1955d23e34d?w=500" alt="Cupcakes"/>
                        <h3 style={{textAlign:"center"}}>Vanilla Cupcakes</h3>
                        <p style={{textAlign:"center"}}>Sweet and delicious treats</p>
                        <h4 style={{textAlign:"center"}}>₹80</h4>
                        <button>Add to Cart</button>

            </div>
        
             
          </div>
        </section>
            <section className="offer">

    <div className='offer_content'>

        <p>EXCLUSIVE OFFER</p>

        <h2 className='offcontent'>Make Every Celebration Sweeter!</h2>

        <p>
            Explore our delicious collection of celebration cakes.
        </p>

        <button>Order Your Cake →</button>


    </div>
    <div className="offer_cake">
      <img src={Home_image} alt="offer_cake" />
    </div>
     

</section>
<footer className="contact-footer">
        © 2026 Sweet Cravings Bakery. All rights reserved.
        &nbsp; | &nbsp;
        Bake Happiness, Share Smiles ❤️
      </footer>
   </>
  )
}

export default Home
