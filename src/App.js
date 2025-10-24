// import React from 'react'
// import { BrowserRouter as Router,Route } from 'react-router-dom'
// import HomePage from './Container/Homepage'
// import LoginPage from './Container/LoginPage'
// import RegisterPage from './Container/Registerpage'
// function App() {
//   return (
//     <div>
//       <text>Anmol</text>
//       <Router>
//         <Route path='/' exact Component={HomePage}/>
//         <Route path='/login' Component={HomePage}/>
//         <Route path='/Loginpage' Component={LoginPage}/>
//         <Route path='/Registerpage' Component={RegisterPage}/>
//       </Router>
//     </div>
//   )
// }

// export default App
// import React from 'react';
// import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
// import HomePage from './Container/Homepage';
// import LoginPage from './Container/LoginPage';
// import RegisterPage from './Container/Registerpage';


//  function App() {


//   const loggedin = localStorage.getItem('Loggedin')
//   console.log('logged',loggedin)
//   return (
// <>

//     {
//       loggedin? 
//       <Routes >
//       <Route path="/login" element={<LoginPage />} />
//       </Routes>
//       :
//       <div>
   
//       <Router>
//         <Routes> 
//           <Route path="/" element={<HomePage />} />
//           <Route path="/login" element={<LoginPage />} />
//           <Route path="/signup" element={<RegisterPage />} />
//         </Routes>
//       </Router>
//     </div>
//     }
//     </>

//   );
// }

// export default App;


import React, { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import HomePage from './Container/Homepage';
import LoginPage from './Container/LoginPage';
import RegisterPage from './Container/Registerpage';
import { useDispatch, useSelector } from 'react-redux';
import { isloggeduserforRefresh } from './Actions';
function App() {
  const loggedin = localStorage.getItem('Loggedin');
   const auth  = useSelector(state=>state.auth)
   const dispatch  = useDispatch()
  console.log('logged', loggedin);
//   useEffect(()=>{
// if(!auth.aunthenticated){
// dispatch(isloggeduserforRefresh())
// }
//   },[])
useEffect(() => {
  if (!auth.authenticated) {
    dispatch(isloggeduserforRefresh());
  }
}, []);

  return (
    <Router>
      <Routes>
      {loggedin ? (
  <>
    <Route path="/" element={<HomePage />} />
    <Route path="/signup" element={<RegisterPage />} />
    <Route path="*" element={<Navigate to="/home" />} />
    <Route path="/login" element={<LoginPage/>}  />
  </>
) : (
  <>
    <Route path="/" element={<LoginPage />} />
    <Route path="/signup" element={<RegisterPage />} />
    <Route path="*" element={<Navigate to="/" />} />
  </>
)}

      </Routes>
    </Router>
  );
}

export default App;
