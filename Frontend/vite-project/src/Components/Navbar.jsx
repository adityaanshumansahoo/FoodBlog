import Model from "./Model";
import "./Navbar.css";
import React,{useState,useEffect} from "react";
import Inputfrom from './Inputfrom.jsx'
import { NavLink } from "react-router-dom";

function Navbar() {
  const [isOpen, setisOpen] = useState(false);
  let token=localStorage.getItem('token');
  const [isLogin, setisLogin] = useState(token ? false:true )
  useEffect(() => {
      setisLogin(token ? false:true)
  }, [token])
  function handelpopup() {
    if (token){
      localStorage.removeItem('token')
      localStorage.removeItem('user')
      setisLogin(true)
    }
    else{
      setisLogin(true)
    }
    setisOpen(true)
  }
  return (<>
    <nav className="navbar">
      
      <div className="logo">
        Food Blog
      </div>

      
      <ul className="nav-links">
        <li><NavLink to="/">Home</NavLink></li>
        <li onClick={()=>isLogin && setisOpen(true)}><NavLink to={!isLogin? "/myrecipe":"/"}>My Recipes</NavLink></li>
        <li onClick={()=>isLogin && setisOpen(true)}><NavLink to={!isLogin?"/favoriterecipe":'/'}>Favorites</NavLink></li>
        <li className="login-btn" onClick={handelpopup}>{(isLogin)? 'login':'logout'}</li>
      </ul>
    </nav>
   {(isOpen)&&  <Model onClose={()=>setisOpen(false)}> <Inputfrom setisOpen={()=>setisOpen(false)} /> </Model> }
    </>
  );
}

export default Navbar;
