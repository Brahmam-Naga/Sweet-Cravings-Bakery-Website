import React from 'react'
import head_image from '../assets/head-image.png'
import hero_cake from '../assets/hero-cake.jpg'
import cookies from '../assets/cookies.png'
import About_img from '../assets/About_img.png'
import './About.css'
function About() {
  return (
    <div className="about-page">
      <section className="about-hero">
        <div className='about-hero-content'>
        <p id = "about-tag"className='text5'>-----WELCOME TO SWEET CRAVINGS-----</p>
        <h1 className='text1'>Every Bite Has
        <br/><span>A Story!</span></h1>
        <p className='text5'>We believe happiness is homemade.
          <br/>From delicious cakes to freshly baked 
          <br/>pastries, every creation brings a little 
          <br/> sweetness into your life.
          
        </p>
          <button className="about-btn">
                        Discover Our Story →
                    </button>
                    </div>
          <div className="about-hero-image">
                    <img
                        src={cookies}
                        alt="Bakery delicious products"
                    />
                </div>            

      </section>
      <section className='story-section'>
        <div className='story-image'>
          <img src={About_img} alt="Freshly Baked Bread" />
        </div>
        <div className='story-content'>
        <p className="section-tag">OUR STORY</p>
        <h2 className='text2'>Baking Happiness,
          <br/><span>One Bite at a Time</span>
        </h2>
        <p className='text5'>
                        Sweet Cravings is all about the love
                        of baking and creating unforgettable
                        sweet moments.
                    </p>

                    <p className='text5'>
                        From rich chocolate cakes and crispy
                        croissants to freshly baked breads,
                        we bring together delicious flavours
                        and beautiful creations.
                    </p>

                    <p className='text5'>
                        Our goal is simple: to make every
                        celebration sweeter and every day
                        more delicious.
                    </p>
                    <h3>Made with Love ❤️</h3>
                    </div>
      </section>
     <section className="choose-section">

                <div className="choose-heading">

                    <p className="section-tag">
                        OUR SPECIALITY
                    </p>

                    <h2 className='text3'>
                        Why Choose Sweet Cravings?
                    </h2>

                    <p className='text5'>
                        A little sweetness makes every moment special.
                    </p>

                </div>


                <div className="choose-container">

                    <div className="choose-card">

                        <div className="choose-icon">🥐</div>

                        <h3>Freshly Baked</h3>

                        <p className='text5'>
                            Enjoy delicious bakery products
                            prepared fresh with care.
                        </p>

                    </div>


                    <div className="choose-card">

                        <div className="choose-icon">❤️</div>

                        <h3>Made with Love</h3>

                        <p className='text5'>
                            Every creation is prepared with
                            passion and attention to detail.
                        </p>

                    </div>


                    <div className="choose-card">

                        <div className="choose-icon">🍰</div>

                        <h3>Premium Quality</h3>

                        <p className='text5'>
                            Delicious flavours and quality
                            ingredients in every bite.
                        </p>

                    </div>

                </div>

            </section>
            <section className='about-banner'>
              <div className='banner-content'>
                <p className='text5'>MADE FOR YOUR SPECIAL MOMENTS</p>
                <h2 className='text4'>Life is Better with Something Sweet!</h2>
                <p className='text5'>Discover your favourite treats at Sweet Cravings.</p>
                <button className='banner-button'> Discover Our Story →</button>
              </div>
              <div className='banner-image'>
                <img src={hero_cake} alt="Delicious Celebration Cake" />
              </div>
            </section>
            <footer className="contact-footer">
        © 2026 Sweet Cravings Bakery. All rights reserved.
        &nbsp; | &nbsp;
        Bake Happiness, Share Smiles ❤️
      </footer>


    </div>
  )
}

export default About
