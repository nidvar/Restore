import { useContext, useState } from 'react';
import { GlobalStateContext } from '../../Context/GlobalStateContext';
import Button from '../Button/Button';
import { Menu, Moon, ShoppingBasketIcon, Sun } from 'lucide-react';
import { Link } from 'react-router';

import './Navbar.css';

function Navbar() {
  const context = useContext(GlobalStateContext);

  const [theme, setTheme] = useState<string>(() => {
    return localStorage.getItem('theme') || 'light';
  });
  const [dropdown, setDropdown] = useState(false);

  const toggle = ()=>{
    const theme = document.documentElement.getAttribute('data-theme');
    const next = theme === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', next);
    localStorage.setItem('theme', next);
    if(document.documentElement.getAttribute('data-theme') === 'light'){
      setTheme('dark');
    }else{
      setTheme('light');
    }
  }

  const toggleMenu = ()=>{
    if(dropdown){
      setDropdown(false)
    }else{
      setDropdown(true);
    }
  }

  return (
    <div className="navbar">
      <div className='inner-navbar'>
        <div className='navbar-icon-container'>
          <Link to="/"><img src='../../../images/c-sharp.png' /></Link>
          <Link to="/">ASP.NET Core</Link>
        </div>
        <div className='nav-items-container'>
          <div className='desktop nav-items-container'>
            {
              context?.user?
              <Button buttonText='LOGOUT' fn={context?.logout}></Button>:
              <Link to="/login">LOGIN</Link>
            }
            <Link to="/catalog">CATALOG</Link>
            <Link to='/basket'>
              <div className='shopping-basket-icon-container'>
                <ShoppingBasketIcon />
                <div className='number-circle-desktop number-circle'>{context?.quantity}</div>
              </div>
            </Link>
          </div>
          <div className='mobile mobile-navbar'>
            <button className='pure-button' onClick={toggleMenu}>
              <Menu />
            </button>
            {
              dropdown?
                <div className='dropdown-nav'>
                  <Link to="/login" onClick={toggleMenu}>LOGIN</Link>
                  <Link to="/catalog" onClick={toggleMenu}>CATALOG</Link>
                  <Link to='/basket' onClick={toggleMenu}>
                    <div className='shopping-basket-icon-container'>
                      <ShoppingBasketIcon />
                      <div className='number-circle-mobile number-circle'>{context?.quantity}</div>
                    </div>
                  </Link>
                </div>:null
            }
          </div>
          <div className='toggle-theme-container' onClick={toggle}>
            {
              theme != "light"?
              <Sun />:
              <Moon />
            }
          </div>
        </div>
      </div>
    </div>
  )
}

export default Navbar
