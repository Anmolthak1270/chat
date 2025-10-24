// import React, { useState } from 'react';
// import './style.css';
// import Header from '../../Components/Layout/Header';
// import { useDispatch, useSelector } from 'react-redux';
// import { login } from '../../Actions';
// import { redirect } from 'react-router-dom';

// const LoginPage = () => {

//   const [formData, setFormData] = useState({
//     email: '',
//     password: '',
//   });
// const auth = useSelector(state=>state.auth);


// const dispatch = useDispatch();
//   const handleChange = (e) => {
//     const { name, value } = e.target;
//     setFormData({ ...formData, [name]: value });
//   };

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     // Add login logic here (e.g., API call)
// if(formData.email && formData.password){
//   const user ={
//     email:formData.email,
//     password:formData.password
//   }
//   dispatch(login(user))
// }
// else{
// alert('Enter the Data')
// }

   

//     console.log('Login Submitted:', formData);
//   };

//   if(auth.authenticated){
//     console.log('auth authenticated',auth.authenticated )
//     return <redirect to ={'/home'}/>
//   }

//   return (
//     <>
    
//       <Header/>
//     <div className="login-page">
//       <h2>Login</h2>
//       <form onSubmit={handleSubmit} className="login-form">
//         <div className="form-group">
//           <label htmlFor="email">Email</label>
//           <input
//             type="email"
//             id="email"
//             name="email"
//             value={formData.email}
//             onChange={handleChange}
//             required
//           />
//         </div>

//         <div className="form-group">
//           <label htmlFor="password">Password</label>
//           <input
//             type="password"
//             id="password"
//             name="password"
//             value={formData.password}
//             onChange={handleChange}
//             required
//           />
//         </div>

//         <button type="submit" className="login-button">Login</button>
//       </form>
//     </div>
//     </>
//   );
// };

// export default LoginPage;
import React, { useState } from 'react';
import './style.css';
import Header from '../../Components/Layout/Header';
import { useDispatch, useSelector } from 'react-redux';
import { login } from '../../Actions';
import { Navigate } from 'react-router-dom';  // ✅ Import Navigate

const LoginPage = () => {
  const [formData, setFormData] = useState({
    email: '',
    password: '',
  });

  const auth = useSelector((state) => state.auth);
  console.log('auth is here ',auth)
  const dispatch = useDispatch();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (formData.email && formData.password) {
      const user = {
        email: formData.email,
        password: formData.password,
      };
      console.log('user', user)
      dispatch(login(user));


      if (auth.aunthenticated) {
        console.log('hgjhghghgkg');
        localStorage.setItem('Loggedin',true);
   
       console.log('User is authenticated, redirecting...');
       return <Navigate to="/" />;
     }
    } else {
      alert('Enter the Data');
    }

    console.log('Login Submitted:', formData);

 
  };

  // ✅ Use Navigate instead of redirect
 

  return (
    <>
      <Header />
      <div className="login-page">
        <h2>Login</h2>
        <form onSubmit={handleSubmit} className="login-form">
          <div className="form-group">
            <label htmlFor="email">Email</label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="password">Password</label>
            <input
              type="password"
              id="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              required
            />
          </div>

          <button type="submit" className="login-button">
            Login
          </button>
        </form>
      </div>
    </>
  );
};

export default LoginPage;
