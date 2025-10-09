import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
//import './App.css'
import About from './components/about';
import Testimonial from './components/Testimonial';
import Home from './components/Home';
//import Navbar from './components/Navbar';
import "bootstrap/dist/css/bootstrap.min.css";
import 'bootstrap/dist/js/bootstrap.bundle.min';

import "./styles/products.css"


function App(){
  return (
    <div>
      {/* <Navbar/> */}
      <Home />
      
    </div>
  );
}


 export default App;