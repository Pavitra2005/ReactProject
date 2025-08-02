import React from 'react';
import {Link,Route,Routes,BrowserRouter} from "react-router-dom";
import Home from './Home';
import Nutrition from './Nutrition';
import Recipes from './Recipes'
import Login from './Login';
import Contact from './Contact';
import Registration from './Registration'
import './Navbar.css';
import Breakfast from './Breakfast';
import Lunch from './Lunch';
import Dinner from './Dinner';
import Diet from './Diet';
import Register from './Register';
export default function Navbar(){
    return(
        <>
        <BrowserRouter>
          <div className="navbar">
            <nav>
                <ul>
                    <li><Link to="/Home">Home</Link></li>
                    <li><Link to="/Nutrition">Nutrition</Link></li>
                    <li><Link to="/Recipes">Recipes</Link></li>
                    <li><Link to="/Login">Login</Link></li>
                    <li><Link to="/Register">Register</Link></li>
                    <li><Link to="/Contact">Contact Us</Link></li>
                    <li><Link to="/Registration">Registration</Link></li>
                    <li><Link to="/Breakfast"></Link></li>
                    <li><Link to="/Lunch"></Link></li>
                    <li><Link to="/Dinner"></Link></li>
                    <li><Link to="/Diet"></Link></li>
                </ul>
            </nav>
          </div>
            <Routes>
                <Route path="/" element={<Home/>}/>
                <Route path="Home" element={<Home/>}/>
                <Route path="Nutrition" element={<Nutrition/>}/>
                <Route path="Recipes" element={<Recipes/>}/>
                <Route path="Login" element={<Login/>}/>
                <Route path="Register" element={<Register/>}/>
                <Route path="Contact" element={<Contact/>}/> 
                <Route path="Registration" element={<Registration/>}/> 
                <Route path="Breakfast" element={<Breakfast/>}/> 
                <Route path="Lunch" element={<Lunch/>}/>
                <Route path="Dinner" element={<Dinner/>}/> 
                <Route path="Diet" element={<Diet/>}/>  
            </Routes>
        </BrowserRouter>
        </>
    )
}

