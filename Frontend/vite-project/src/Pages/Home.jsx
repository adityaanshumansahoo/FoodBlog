import React from 'react'
import home from '../assets/home2.png'
import Navbar from '../Components/Navbar'
import Footer from '../Components/Footer'
import Recipiiteams from '../Components/Recipiiteams'
import { useNavigate } from 'react-router-dom'

const Home = () => {
  const navigate=useNavigate();
  return (
    <div>
    
       <section>
            <div className='left'>
                <h1>Food-Recipe</h1>
                <h4>Welcome to our food website, where cooking becomes simple, enjoyable, and delicious. We bring you a wide collection of easy-to-follow recipes made with everyday ingredients, perfect for beginners as well as food lovers. From quick meals to traditional favorites, our goal is to inspire you to cook with confidence and enjoy homemade food every day. Explore new flavors, learn step-by-step cooking methods, and make every meal special with us.</h4>
                <button onClick={()=>navigate("/addfoodrecipes")}>Share Your Recipe</button>
            </div>
            <div className='right'>
                <img src={home} height='300px' width='300px' />
            </div>
       </section>
        <div>
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1440 320"><path fill="#ff5500" fill-opacity="1" d="M0,64L40,90.7C80,117,160,171,240,186.7C320,203,400,181,480,186.7C560,192,640,224,720,234.7C800,245,880,235,960,197.3C1040,160,1120,96,1200,69.3C1280,43,1360,53,1400,58.7L1440,64L1440,320L1400,320C1360,320,1280,320,1200,320C1120,320,1040,320,960,320C880,320,800,320,720,320C640,320,560,320,480,320C400,320,320,320,240,320C160,320,80,320,40,320L0,320Z"></path></svg>
        </div>
      <div>
        <Recipiiteams/>
      </div>
    </div>
  )
}

export default Home
