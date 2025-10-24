import React, { useState } from 'react';
import './style.css';
import { signup } from '../../Actions';
import { useDispatch } from 'react-redux';
import Header from '../../Components/Layout/Header';
const RegisterPage = () => {
  const [formData, setFormData] = useState({
    username: '',
    email: '',
    password: '',
  });
 const Dispatch = useDispatch();
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const user = {email:formData.email,password:formData.password,username: formData.username}
Dispatch(signup(user))
    // Add form submission logic here (e.g., API call)
    console.log('Form Submitted:', formData);
  };

  return (
    <>
    <Header/>
    <div className="register-page">

      <h2>Register</h2>
      <form onSubmit={handleSubmit} className="register-form">
        <div className="form-group">
          <label htmlFor="username">Username</label>
          <input
            type="text"
            id="username"
            name="username"
            value={formData.username}
            onChange={handleChange}
            required
          />
        </div>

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

        <button type="submit" className="register-button">Register</button>
      </form>
    </div>
            </>
  );
};

export default RegisterPage;

/* RegisterPage.css */
