// import React from 'react';
// import ReactDOM from 'react-dom/client';
// import './index.css';
// import App from './App';
// import reportWebVitals from './reportWebVitals';
// // Import the functions you need from the SDKs you need
// import { initializeApp } from "firebase/app";
// import { getAnalytics } from "firebase/analytics";
// // TODO: Add SDKs for Firebase products that you want to use
// // https://firebase.google.com/docs/web/setup#available-libraries

// // Your web app's Firebase configuration
// // For Firebase JS SDK v7.20.0 and later, measurementId is optional
// const firebaseConfig = {
//   apiKey: "AIzaSyBdlYtWdOnsXp8UvVlpqtc7Q8r-pSo26vw",
//   authDomain: "chat-8faaf.firebaseapp.com",
//   projectId: "chat-8faaf",
//   storageBucket: "chat-8faaf.firebasestorage.app",
//   messagingSenderId: "43313422364",
//   appId: "1:43313422364:web:2373fc6ba3b17a3849bfd9",
//   measurementId: "G-010H9Y5GH1"
// };
// import { Provider } from 'react-redux';
// import store from './Store/index'
// // Initialize Firebase

// const app = initializeApp(firebaseConfig);
// window.Stors  = store;
// const analytics = getAnalytics(app);
// const root = ReactDOM.createRoot(document.getElementById('root'));
// root.render(
//   <Provider store={store }>

//   <React.StrictMode>
//     <App />
//   </React.StrictMode>
//   </Provider>
// );

// // If you want to start measuring performance in your app, pass a function
// // to log results (for example: reportWebVitals(console.log))
// // or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals
// reportWebVitals();
import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';
import reportWebVitals from './reportWebVitals';
import { Provider } from 'react-redux';
import store from './Store/index';

// Import the functions you need from the SDKs you need
// import { initializeApp } from "firebase/app";
import { initializeApp, getApps } from "firebase/app";

import { getAnalytics } from "firebase/analytics";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyBdlYtWdOnsXp8UvVlpqtc7Q8r-pSo26vw",
  authDomain: "chat-8faaf.firebaseapp.com",
  projectId: "chat-8faaf",
  storageBucket: "chat-8faaf.firebasestorage.app",
  messagingSenderId: "43313422364",
  appId: "1:43313422364:web:2373fc6ba3b17a3849bfd9",
  measurementId: "G-010H9Y5GH1"
};

// Initialize Firebase
// const app = initializeApp(firebaseConfig);
const app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApps()[0];
const analytics = getAnalytics(app);

// Expose store to the window (not recommended for production)
window.Stors = store;

// Render the app
const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <Provider store={store}>
    <React.StrictMode>
      <App />
    </React.StrictMode>
  </Provider>
);

// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals
reportWebVitals();
