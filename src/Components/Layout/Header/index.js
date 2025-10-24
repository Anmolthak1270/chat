import React from 'react';
import { Link } from 'react-router-dom';
import './style.css'; // Optional: Add your styles here
import {  useDispatch, useSelector } from 'react-redux';
import { logout } from '../../../Actions/auth.action';

const Header = () => {
  const auth = useSelector((state) => state.auth);
  console.log('auth Name is aunthenticated ',auth.aunthenticated)
  console.log('auth Name is authenticating ',auth.authenticating)
  const dispatch = useDispatch();
  const loggedin = localStorage.getItem('Loggedin');

  const handlelogout =()=>{
    dispatch(logout())
  }
 
  
  return (
    <header>
      <nav className="navbar">
        <div className="navbar-logo">
          <Link to="/">ChatON</Link>
        </div>
        <ul className="navbar-links">
          {/* { 
            auth.authenticating==false || auth.authenticating==undefined
            ?  
            <>
            <li>
            <Link to="/">Login</Link>
          </li>
          <li>
            <Link to="/signup">Sign Up</Link>
          </li>

          
            </>:
            null

      

        } */}
         {/* {
        auth.authenticating==true||undefined ? 
        <div style={{color:'white'}}>
        {   `Hii , ${auth.Name}`
    
    }
    
                     <li>
            
                     <Link to="/logout" onClick={handlelogout}>Logout</Link>
                   </li>
                    </div> : null} */}

 {
  auth.aunthenticated==false?
  <div>
  <li>
<Link to="/login">Login</Link>
</li>
<li>
<Link to="/signup">Sign Up</Link>
</li>
</div> :  <div style={{color:'white'}}>
        {   `Hii , ${auth.Name}`
    
    }
    
                     <li>
            
                     <Link to="/logout" onClick={handlelogout}>Logout</Link>
                   </li>
                    </div>
} 
 {/* <li>
<Link to="/login">Login</Link>
</li>
<li>
<Link to="/signup">Sign Up</Link>
</li> */}
{/* <li>  */}
            
            {/* <Link to="/logout" onClick={handlelogout}>Logout</Link>
          </li> */}
       
       {/* <li>
            
            <Link to="/logout" onClick={handlelogout}>Logout</Link>
          </li> */}
        </ul>
       
      </nav>
    </header>
  );
};

export default Header;


