// // // import { getFirestore, collection, addDoc } from "firebase/firestore";
// // // import { getAuth, createUserWithEmailAndPassword } from "firebase/auth";
// // // import { initializeApp } from "firebase/app";

// // // // Firebase configuration
// // // const firebaseConfig = {
// // //   apiKey: "AIzaSyBdlYtWdOnsXp8UvVlpqtc7Q8r-pSo26vw",
// // //   authDomain: "chat-8faaf.firebaseapp.com",
// // //   projectId: "chat-8faaf",
// // //   storageBucket: "chat-8faaf.firebasestorage.app",
// // //   messagingSenderId: "43313422364",
// // //   appId: "1:43313422364:web:2373fc6ba3b17a3849bfd9",
// // //   measurementId: "G-010H9Y5GH1"
// // // };

// // // // Initialize Firebase
// // // const app = initializeApp(firebaseConfig);
// // // const db = getFirestore(app);
// // // const auth = getAuth(app);

// // // export const signup = (user) => {
// // //   return async (dispatch) => {
// // //     const { email, password, username } = user;

// // //     try {
// // //       // Create user with email and password
// // //       const userCredential = await createUserWithEmailAndPassword(auth, email, password);

// // //       // Add user data to Firestore

// // //       const currentuser = auth.currentUser
// // //      const name = `${username}`
// // //       currentuser.updateProfile({
// // //         displayName:name
// // //       })
// // //       await addDoc(collection(db, "users"), {
// // //         uid: userCredential.user.uid,
// // //         email: userCredential.user.email,
// // //         username: username,
// // //         createdAt: new Date().toISOString(),
// // //       }).then(()=>{
// // //         const Loggedin = {
// // //           firstname:username,
// // //           uid: userCredential.user.uid,
// // //           email: userCredential.user.email,
// // //         }
// // //         localStorage.setItem('user',JSON.stringify(Loggedin))
// // //         console.log('user logged inn')
// // //       }).catch((err)=>{
// // //         console.log(err)
// // //       })

// // //       // Dispatch success action
// // //       dispatch({
// // //         type: "SIGNUP_SUCCESS",
// // //         payload: {
// // //           uid: userCredential.user.uid,
// // //           email: userCredential.user.email,
// // //           username: username,
// // //         },
// // //       });

      
// // //     } catch (error) {
// // //       // Dispatch failure action
// // //       dispatch({
// // //         type: "SIGNUP_FAILURE",
// // //         payload: error.message,
// // //       });
// // //     }
// // //   };
// // // };


// // import { initializeApp } from "firebase/app";
// // import { getFirestore, doc, setDoc } from "firebase/firestore";
// // import { getAuth, createUserWithEmailAndPassword, updateProfile } from "firebase/auth";

// // // ✅ Firebase configuration
// // const firebaseConfig = {
// //   apiKey: "AIzaSyBdlYtWdOnsXp8UvVlpqtc7Q8r-pSo26vw",
// //   authDomain: "chat-8faaf.firebaseapp.com",
// //   projectId: "chat-8faaf",
// //   storageBucket: "chat-8faaf.firebasestorage.app",
// //   messagingSenderId: "43313422364",
// //   appId: "1:43313422364:web:2373fc6ba3b17a3849bfd9",
// //   measurementId: "G-010H9Y5GH1"
// // };

// // // ✅ Initialize Firebase
// // const app = initializeApp(firebaseConfig);
// // const db = getFirestore(app);
// // const auth = getAuth(app);

// // // ✅ Signup function
// // export const signup = (user) => {
// //   return async (dispatch) => {
// //     const { email, password, username } = user;

// //     try {
// //       // ✅ Create user with email and password
// //       const userCredential = await createUserWithEmailAndPassword(auth, email, password);
// //       const currentUser = userCredential.user;

// //       // ✅ Update profile (display name)
// //       await updateProfile(currentUser, { displayName: username });

// //       // ✅ Store user data in Firestore with UID as document ID
// //       await setDoc(doc(db, "users", currentUser.uid), {
// //         uid: currentUser.uid,
// //         email: currentUser.email,
// //         username: username,
// //         createdAt: new Date().toISOString(),
// //       });

// //       // ✅ Save user in localStorage
// //       const loggedInUser = {
// //         firstname: username,
// //         uid: currentUser.uid,
// //         email: currentUser.email,
// //       };
// //       localStorage.setItem("user", JSON.stringify(loggedInUser));

// //       console.log("✅ User signed up and stored in Firestore!");

// //       // ✅ Dispatch success action
// //       dispatch({
// //         type: "SIGNUP_SUCCESS",
// //         payload: loggedInUser,
// //       });

// //     } catch (error) {
// //       console.error("❌ Signup failed:", error.message);
      
// //       // ❌ Dispatch failure action
// //       dispatch({
// //         type: "SIGNUP_FAILURE",
// //         payload: error.message,
// //       });
// //     }
// //   };
// // };

import { initializeApp } from "firebase/app";
import { getFirestore, doc, setDoc, where,updateDoc } from "firebase/firestore";
import { getAuth, createUserWithEmailAndPassword, updateProfile, signInWithCredential, signInWithEmailAndPassword } from "firebase/auth";
import { Authdispatch_const } from "./Constant";
import { data } from "react-router-dom";

// ✅ Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyBdlYtWdOnsXp8UvVlpqtc7Q8r-pSo26vw",
  authDomain: "chat-8faaf.firebaseapp.com",
  projectId: "chat-8faaf",
  storageBucket: "chat-8faaf.firebasestorage.app",
  messagingSenderId: "43313422364",
  appId: "1:43313422364:web:2373fc6ba3b17a3849bfd9",
  measurementId: "G-010H9Y5GH1"
};

// ✅ Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app); // ✅ Make sure Firestore is initialized


// ✅ Signup function
export const signup = (user) => {
  return async (dispatch) => {
    const { email, password, username } = user;

    dispatch({
      type: Authdispatch_const.USER_LOGIN,
      payload:'UserLogin...',
    });
    try {
      // ✅ Create user with email and password
      const userCredential = await createUserWithEmailAndPassword(auth, email, password);
      const currentUser = userCredential.user;

      console.log("🔥 Firestore DB Instance:", db); // ✅ Debugging Firestore

      // ✅ Ensure currentUser exists before updating profile
      if (currentUser) {
        await updateProfile(currentUser, { displayName: username });
      }

      // ✅ Correct Firestore Write
      await setDoc(doc(db, "users", currentUser.uid), {
        uid: currentUser.uid,
        email: currentUser.email,
        username: username,
        createdAt: new Date().toISOString(),
      });

      // ✅ Save user in localStorage
      localStorage.setItem(
        "user",
        JSON.stringify({
          firstname: username,
          uid: currentUser.uid,
          email: currentUser.email,
        })
      );

      console.log("✅ User signed up and stored in Firestore!");

      // ✅ Dispatch success action
const data = localStorage.getItem('user');
console.log('data is -')
      
      dispatch({
        type:Authdispatch_const.REGISTER_SUCCESS,
        payload: {
          uid: currentUser.uid,
          email: currentUser.email,
          username: username,
        },
      });

    } catch (error) {
      console.error("❌ Signup failed:", error.message);

      // ❌ Dispatch failure action
      dispatch({
        type: Authdispatch_const.SIGNUP_FAILURE,
        payload: error.message,
      });
    }
  };
};

// export const login = (user)=>{
//   return(dispatch)=>{

//     try{
// const{email,password} = user;
// const userCredential = signInWithEmailAndPassword(auth,email,password).then((data)=>{
//   console.log(data)
// }).catch(err=>{
//   console.log(err)
// })

//     }catch(err){
// console.log('internet connection or server down ')
//     }
//   }
// }

export const login = (user) => {
  return async (dispatch) => {
    const { email, password } = user;

    dispatch({
      type: Authdispatch_const.USER_LOGIN,
      payload: 'UserLogin...',
    });

    try {
      // ✅ Sign in user
      const userCredential = await signInWithEmailAndPassword(auth, email, password);
      const currentUser = userCredential.user;

      console.log("✅ User logged in:", currentUser);

      // ✅ Save user in localStorage
      localStorage.setItem(
        "user",
        JSON.stringify({
          uid: currentUser.uid,
          email: currentUser.email,
          firstname: currentUser.displayName || "User",
        })
      );

      // ✅ Dispatch success action
      dispatch({
        type: Authdispatch_const.SIGNUP_SUCCESS,
        payload: {
          uid: currentUser.uid,
          email: currentUser.email,
          username: currentUser.displayName || "User",
        },
      });

      await updateDoc(doc(db,'users',currentUser.uid),{
        isOnline:true
      })

    } catch (error) {
      console.error("❌ Login failed:", error.message);

      // ❌ Dispatch failure action
      dispatch({
        type: Authdispatch_const.SIGNUP_FAILURE,
        payload: error.message,
      });
    }
  };
};


export const isloggeduserforRefresh = ()=>{
console.log('rgfrw')
return async dispatch =>{
  const user  = localStorage.getItem('user')?JSON.parse(localStorage.getItem('user')):null
console.log('user',user)
  if(user){
    dispatch({
      type:`${Authdispatch_const.SIGNUP_SUCCESS}`,
      payload:user
    })
  }
  else{
    dispatch({
      type:`${Authdispatch_const.SIGNUP_FAILURE}`,
      payload:{error:'login again please '}
    })
  }
}
}


// export const logout = ()=>{
//   return async dispatch =>{
// dispatch({type:Authdispatch_const.USER_LOGOUT})

// auth.signOut().then(()=>{
//   localStorage.clear();
//   dispatch({type:Authdispatch_const.USER_LOGOUT_SUCCESS})

// }).catch(error=>{
//   console.log('error');
//   dispatch({type:Authdispatch_const.USER_LOGOUT_FAILURE,payload:error})
// })
//   }
// }
// export const logout = () => {
//   return async dispatch => {
//     dispatch({ type: Authdispatch_const.USER_LOGOUT });
//     // const database = db;
//     const uid = JSON.parse(localStorage.getItem("user"));
//     const logout = setDoc(doc(db,'user'))
//      const offline = logout(where,"uid","==",uid.uid)
//     try {
//       await auth.signOut();
//       localStorage.clear();
//       dispatch({ type: Authdispatch_const.USER_LOGOUT_SUCCESS });
//     } catch (error) {
//       console.error('Logout Error:', error);
//       dispatch({ type: Authdispatch_const.USER_LOGOUT_FAILURE, payload: error });
//     }
//   };
// };
// import { doc, updateDoc } from "firebase/firestore";
// import { auth, db } from "../firebase"; // Ensure correct imports
// import { Authdispatch_const } from "./Constant";

export const logout = () => {
  return async (dispatch) => {
    dispatch({ type: Authdispatch_const.USER_LOGOUT });

    const user = JSON.parse(localStorage.getItem("user")); // Retrieve user data from localStorage
    if (!user || !user.uid) return;

    try {
      // Set user isOnline to false
      const userRef = doc(db, "users", user.uid);
      await updateDoc(userRef, { isOnline: false });

      // Sign out user
      await auth.signOut();
      localStorage.clear();

      dispatch({ type: Authdispatch_const.USER_LOGOUT_SUCCESS });
    } catch (error) {
      console.error("Logout Error:", error);
      dispatch({ type: Authdispatch_const.USER_LOGOUT_FAILURE, payload: error });
    }
  };
};
