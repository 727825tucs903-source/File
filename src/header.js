import React from "react";
import "./header.css";
import { Routes,Route, Link } from "react-router-dom";
import { useNavigate } from "react-router-dom";
//import CdA from "../CdA";
//import CdB from "../CdB";
import { UserContext } from "./App";
import  { useContext } from "react";
import CdAq from "./CdAq";
import Ipad from "./Ipad";
//import User from "./User";
const Header = () => {
  const user = useContext(UserContext);
  const navigate = useNavigate();
  return (
    <>
    <div className="Header">
      <nav className="menuHeader">
        <ul className="ulHeader">
          <li><img
            src="https://cdn-icons-png.flaticon.com/512/3135/3135755.png"
            alt="Logo"
            width="60"
            height="60"
          /></li>
          <Link to= "/store"><li>{user.col}</li></Link>
          <Link to ="/Ipad"><li>{user.col2}</li></Link>
          <li><a href="#resources">Resources</a></li>
          <li><a href="#pricing">Pricing</a></li>
          <li><a href="#contact">Contact</a></li>
        </ul>
      </nav>
    </div>
    <Routes>
        <Route path="/store" element ={<CdAq/>}> </Route>
        <Route path="/Ipad" element ={<Ipad/>}> </Route>
    </Routes>

    </>
  );
};

export default Header;












/*import React from "react";
import './header.css';


const Header = () => {

return(
    <div  class="Header">

        <nav class="menuHeader" >

        <ul class="UlHeader" >
            <li><img src="https://1000logos.net/wp-content/uploads/2016/10/Apple-Logo.png" alt="apple logo" width="60" height="40"/></li>
            <li>store</li>
            <li>ipad</li>
            <li>iphone</li>
            <li>Watch</li>
            <li>Airpods</li>
            <li>TV & Home</li>
            <li>Entertainment</li>
            <li>Accessories</li>
            <li>Support</li>
        </ul>
        </nav>
 </div>
)

}
export default Header;*/