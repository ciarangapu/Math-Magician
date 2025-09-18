import React from 'react'
import './Navbar.css';

import { Link } from 'react-router-dom';
const Navbar = () => {
  return (
   <header className='navbar'>
    <h1 className='logo'>Math Magician</h1>
  
  <nav>
    <ul>
        <li><Link to="/">Home</Link></li>
          <li><Link to="/calculator">Calculator</Link></li>
          <li><Link to="/quote">Quote</Link></li>
    </ul>
  </nav>
   </header>
  );
};

export default Navbar
