// // import React, { useEffect } from 'react'
// // import Header from '../../Components/Layout/Header'
// // import { useDispatch, useSelector } from 'react-redux'
// // import { getRealtimeUser } from '../../Actions'

// // const Index=()=>{
  
// // const loggedin = localStorage.setItem('Loggedin',false)

// // const auth  = useSelector(state=>state.auth)
// // const user  = useSelector(state=>state.user)
// // console.log('user in home screen ', user)
// // const dispatch = useDispatch();

// // useEffect(()=>{
// //     console.log('object,',auth.uid)
// // dispatch(getRealtimeUser(auth.uid))
// // },[])
// //   return (
// //     <div>
// //      <Header/>
      
    
// //      <div style={{ display: 'flex', height: '100vh', fontFamily: 'Arial, sans-serif', backgroundColor: '#f8f9fa' }}>
// //             {/* User List Section */}
// //             <div style={{ width: '20%', backgroundColor: '#ffffff', color: 'black', padding: '20px', boxShadow: '2px 0 5px rgba(0, 0, 0, 0.1)' }}>
// //                 <h3>Users</h3>
// //                 <ul style={{ listStyle: 'none', padding: 0 }}>
// //                     <li style={{ padding: '10px 0', borderBottom: '1px solid #ddd' }}>{auth.Name}  <span> online</span></li>
// //                     {/* <li style={{ padding: '10px 0', borderBottom: '1px solid #ddd' }}>User 2</li>
// //                     <li style={{ padding: '10px 0', borderBottom: '1px solid #ddd' }}>User 3</li> */}
               
// //                 </ul>
// //             </div>
            
// //             {/* Main Chat Section */}
// //             <div style={{ display: 'flex', flexDirection: 'column', width: '80%', height: '100%', backgroundColor: '#ffffff', boxShadow: '-2px 0 5px rgba(0, 0, 0, 0.1)', borderRadius: '10px', overflow: 'hidden' }}>
// //                 <div style={{ display: 'flex', flex: 1 }}>
// //                     {/* Left Chat Section */}
// //                     <div style={{ width: '50%', padding: '20px', display: 'flex', alignItems: 'flex-start' }}>
// //                         <div style={{ backgroundColor: '#e1f5fe', padding: '10px 15px', borderRadius: '10px', maxWidth: '60%', fontSize: '16px' }}>
// //                             Hello
// //                         </div>
// //                     </div>
                    
// //                     {/* Divider Line */}
// //                     {/* <div style={{ width: '2px', backgroundColor: '#ddd' }}></div> */}
                    
// //                     {/* Right Section */}
// //                     <div style={{ width: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative' }}>
// //                         <button style={{ padding: '12px 24px', fontSize: '16px', backgroundColor: '#007bff', color: 'white', border: 'none', cursor: 'pointer', borderRadius: '5px', boxShadow: '0px 2px 5px rgba(0, 0, 0, 0.2)', position: 'absolute', right: '20px', bottom: '20px' }}>
// //                             Send
// //                         </button>
// //                     </div>
// //                 </div>
// //             </div>
// //         </div>
// //        </div>
// //   )
// // }

// // export default Index
// import React, { useEffect ,useState} from 'react'
// import Header from '../../Components/Layout/Header'
// import { useDispatch, useSelector } from 'react-redux'
// import { getRealtimeUser } from '../../Actions'

// const Index = () => {
  
//   const loggedin = localStorage.setItem('Loggedin', false)

//   const auth = useSelector(state => state.auth)
//   const user = useSelector(state => state.user)
//  const[chatstarted, setchatstarted] = useState(false)
//  const [ChatuserName,setchatuserName]=useState('')
//  const[message,setmessage]=useState('');
//   console.log('user in home screen ', user)
//   const dispatch = useDispatch();

//   useEffect(() => {
//     console.log('object,', auth.uid)
//     dispatch(getRealtimeUser(auth.uid))
//   }, [auth.uid, dispatch])

// const initchat =(user)=>{
//   console.log('user in initchat', user)
// setchatstarted(true)
// setchatuserName(user)
// console.log('chatstarted',chatstarted,ChatuserName);
// }

//   return (
//     <div>
//       <Header />
//       <div style={{ display: 'flex', height: '100vh', fontFamily: 'Arial, sans-serif', backgroundColor: '#f8f9fa' }}>
//         {/* User List Section */}
//         <div style={{ width: '20%', backgroundColor: '#ffffff', color: 'black', padding: '20px', boxShadow: '2px 0 5px rgba(0, 0, 0, 0.1)' }}>
//           <h3>Users</h3>
//           <ul style={{ listStyle: 'none', padding: 0 }}>
//             {user.user && user.user.length > 0 ? (
//               user.user.map((usr) => (
//                 <div key={usr.uid} style={{ padding: '10px 0', borderBottom: '1px solid #ddd' }} onClick={() => initchat(usr.username)} >
//                   {usr.username}  <span style={{ color: usr.isOnline ? 'green' : 'red' }}> ● {usr.isOnline ? 'Online' : 'Offline'}</span>
//                 </div>
//               ))
//             ) : (
//               <li>No users found</li>
//             )}
//           </ul>
//         </div>
        
//         {/* Main Chat Section */}

//         <div style={{ display: 'flex', flexDirection: 'column', width: '80%', height: '100%', backgroundColor: '#ffffff', boxShadow: '-2px 0 5px rgba(0, 0, 0, 0.1)', borderRadius: '10px', overflow: 'hidden' }}>
//           <div style={{ display: 'flex', flex: 1 }}>
//             {/* Left Chat Section */}
//             <div style={{ width: '50%', padding: '20px', display: 'flex', alignItems: 'flex-start' }}>
//             <h4>Chatting with: {chatstarted ? ChatuserName : "No one"}</h4>

//               <div style={{ backgroundColor: '#e1f5fe', padding: '10px 15px', borderRadius: '10px', maxWidth: '60%', fontSize: '16px' }}>
//                 Hello
//               </div>
//             </div>
            
//             {/* Right Section */}
//             {
//               chatstarted ?
//               <div>
// <textarea value={message} onchange={(e)=>setmessage(e.target.value)} placeholder='Write the Message'/>

//             <div style={{ width: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative' }}>
//               <button style={{ padding: '12px 24px', fontSize: '16px', backgroundColor: '#007bff', color: 'white', border: 'none', cursor: 'pointer', borderRadius: '5px', boxShadow: '0px 2px 5px rgba(0, 0, 0, 0.2)', position: 'absolute', right: '20px', bottom: '20px' }}>
//                 Send
//               </button> 

//            </div>
//                 </div>:
//                 null
//             }
//           </div>
//         </div>
//       </div>
//     </div>
//   )
// }

// export default Index











//working ---------------------------------------
// import React, { useEffect, useState } from 'react'
// import Header from '../../Components/Layout/Header'
// import { useDispatch, useSelector } from 'react-redux'
// import { Getrealtimeconverstion, getRealtimeUser, MessageAddToDatabase } from '../../Actions'
// // import { Getrealtimeconverstion } from '../../Rootreducer/User.reducer'

// const Index = () => {
//   const dispatch = useDispatch()

//   const auth = useSelector(state => state.auth)
//   const user = useSelector(state => state.user)

//   const [chatStarted, setChatStarted] = useState(false)
//   const [chatUserName, setChatUserName] = useState('')
//   const [message, setMessage] = useState('')
//  const[userid ,setuserid] = useState(null);

//   useEffect(() => {
//     dispatch(getRealtimeUser(auth.uid))
//   }, [auth.uid, dispatch])
  
// console.log('auth is ', auth,user)
//   const initChat = (user) => {
//     console.log('user id is here',user);
//     setChatStarted(true)
//     setChatUserName(user.username)
//     setuserid(user.uid)
//     console.log('vsd');
//     const Bothuserid = {
//       user_uid_1:auth.uid, user_uid_2:user.uid
//     }
//     dispatch(Getrealtimeconverstion({Bothuserid}))
// console.log('sfgd');
//   }

//   const submitmessage = ()=>{
//     console.log('message is sending')

//     const message_obj={
//     user_uid_1:auth.uid,
//     user_uid_2:userid ,
//     message,
//   }
// dispatch(MessageAddToDatabase(message_obj))
//   console.log('message object', message_obj);

  

//   }
//   return (
//     <div>
//       <Header />
//       <div style={{ display: 'flex', height: '100vh', fontFamily: 'Arial, sans-serif', backgroundColor: '#f8f9fa' }}>
        
//         {/* User List Section */}
//         <div style={{ width: '20%', backgroundColor: '#ffffff', color: 'black', padding: '20px', boxShadow: '2px 0 5px rgba(0, 0, 0, 0.1)' }}>
//           <h3>Users</h3>
//           <ul style={{ listStyle: 'none', padding: 0 }}>
//             {user.user && user.user.length > 0 ? (
//               user.user.map((usr) => (
//                 <div
//                   key={usr.uid}
//                   style={{ padding: '10px 0', borderBottom: '1px solid #ddd', cursor: 'pointer' }}
//                   onClick={() => initChat(usr)}
//                 >
//                   {usr.username} <span style={{ color: usr.isOnline ? 'green' : 'red' }}> ● {usr.isOnline ? 'Online' : 'Offline'}</span>
//                 </div>
//               ))
//             ) : (
//               <li>No users found</li>
//             )}
//           </ul>
//         </div>

//         {/* Main Chat Section */}
//         <div style={{
//           display: 'flex',
//           flexDirection: 'column',
//           width: '80%',
//           height: '100%',
//           backgroundColor: '#ffffff',
//           boxShadow: '-2px 0 5px rgba(0, 0, 0, 0.1)',
//           borderRadius: '10px',
//           overflow: 'hidden',
//           position: 'relative'
//         }}>
          
//           {/* Chat Header */}
//           <div style={{ padding: '20px', borderBottom: '1px solid #ddd' }}>
//             <h4>Chatting with: {chatStarted ? chatUserName : "No one"}</h4>
//           </div>

//           {/* Chat Messages Area */}
//           <div style={{ flex: 1, padding: '20px', overflowY: 'auto' }}>
//             {
//               chatStarted ? (
//                 <div style={{
//                   backgroundColor: '#e1f5fe',
//                   padding: '10px 15px',
//                   borderRadius: '10px',
//                   maxWidth: '60%',
//                   fontSize: '16px',
//                   marginBottom: '10px'
//                 }}>
//                   Hello
//                 </div>
//               ) : (
//                 <div style={{ color: '#888' }}>Start a chat by clicking a user</div>
//               )
//             }
//           </div>

//           {/* Chat Input Section */}
//           {
//             chatStarted && (
//               <div style={{
//                 display: 'flex',
//                 padding: '15px 20px',
//                 borderTop: '1px solid #ddd',
//                 backgroundColor: '#f1f1f1'
//               }}>
//                 <textarea
//                   value={message}
//                   onChange={(e) => setMessage(e.target.value)}
//                   placeholder='Write your message...'
//                   style={{
//                     flex: 1,
//                     resize: 'none',
//                     padding: '10px',
//                     fontSize: '16px',
//                     borderRadius: '5px',
//                     border: '1px solid #ccc',
//                     marginRight: '10px',
//                     height: '60px'
//                   }}
//                 />
//                 <button
//                   style={{
//                     padding: '12px 24px',
//                     fontSize: '16px',
//                     backgroundColor: '#007bff',
//                     color: 'white',
//                     border: 'none',
//                     cursor: 'pointer',
//                     borderRadius: '5px'
//                   }}
//                   onClick={() => {
//                     submitmessage()
                    
//                   }}
//                 >
//                   Send
//                 </button>
//               </div>
//             )
//           }
//         </div>
//       </div>
//     </div>
//   )
// }

// export default Index



import React, { useEffect, useState } from 'react';
import Header from '../../Components/Layout/Header';
import { useDispatch, useSelector } from 'react-redux';
import { Getrealtimeconverstion, getRealtimeUser, MessageAddToDatabase } from '../../Actions';

const Index = () => {
  const dispatch = useDispatch();
  const auth = useSelector(state => state.auth);
  const user = useSelector(state => state.user);
  const [chatStarted, setChatStarted] = useState(false);
  const [chatUserName, setChatUserName] = useState('');
  const [message, setMessage] = useState('');
  const [userid, setUserid] = useState(null);

  useEffect(() => {
    dispatch(getRealtimeUser(auth.uid));
  }, [auth.uid, dispatch]);

  useEffect(() => {
    const interval = setInterval(() => {
      if (chatStarted && userid) {
        const Bothuserid = {
          user_uid_1: auth.uid,
          user_uid_2: userid,
        };
        dispatch(Getrealtimeconverstion({ Bothuserid }));
      }
    }, 1000);
    return () => clearInterval(interval);
  }, [chatStarted, userid, auth.uid, dispatch]);

  const initChat = (user) => {
    setChatStarted(true);
    setChatUserName(user.username);
    setUserid(user.uid);
    const Bothuserid = {
      user_uid_1: auth.uid,
      user_uid_2: user.uid,
    };
    dispatch(Getrealtimeconverstion({ Bothuserid }));
  };

  const submitmessage = () => {
    const message_obj = {
      user_uid_1: auth.uid,
      user_uid_2: userid,
      message,
      createdate: new Date().toISOString(),
    };
    dispatch(MessageAddToDatabase(message_obj));
    setMessage('');
  };

  return (
    <div>
      <Header />
      <div style={{ display: 'flex', height: '100vh', fontFamily: 'Arial, sans-serif', backgroundColor: '#f8f9fa' }}>
        {/* User List Section */}
        <div style={{ width: '20%', backgroundColor: '#ffffff', color: 'black', padding: '20px', boxShadow: '2px 0 5px rgba(0, 0, 0, 0.1)', overflowY: 'auto' }}>
          <h3>Users</h3>
          <ul style={{ listStyle: 'none', padding: 0 }}>
            {user.user && user.user.length > 0 ? (
              user.user.map((usr) => (
                <div
                  key={usr.uid}
                  style={{
                    padding: '10px 0',
                    borderBottom: '1px solid #ddd',
                    cursor: 'pointer',
                    backgroundColor: usr.uid === userid ? '#f5deb3' : 'transparent'
                  }}
                  onClick={() => initChat(usr)}
                >
                  {usr.username} <span style={{ color: usr.isOnline ? 'green' : 'red' }}> ● {usr.isOnline ? 'Online' : 'Offline'}</span>
                </div>
              ))
            ) : (
              <li>No users found</li>
            )}
          </ul>
        </div>

        {/* Main Chat Section */}
        <div style={{
          display: 'flex',
          flexDirection: 'column',
          width: '80%',
          height: '100%',
          backgroundColor: '#ffffff',
          boxShadow: '-2px 0 5px rgba(0, 0, 0, 0.1)',
          borderRadius: '10px',
          overflow: 'hidden',
          position: 'relative'
        }}>
          {/* Chat Header */}
          <div style={{ padding: '20px', borderBottom: '1px solid #ddd' }}>
            <h4>Chatting with: {chatStarted ? chatUserName : "No one"}</h4>
          </div>

          {/* Chat Messages Area */}
          <div style={{ flex: 1, padding: '20px', overflowY: 'auto' }}>
            {
              chatStarted && user.conversation && user.conversation.length > 0 ? (
                user.conversation
                  .filter(msg =>
                    (msg.user_uid_1 === auth.uid && msg.user_uid_2 === userid) ||
                    (msg.user_uid_2 === auth.uid && msg.user_uid_1 === userid)
                  )
                  .sort((a, b) => new Date(a.createdate) - new Date(b.createdate))
                  .map((msg, index) => (
                    <div
                      key={index}
                      style={{
                        backgroundColor: msg.user_uid_1 === auth.uid ? '#007bff' : '#e1f5fe',
                        color: msg.user_uid_1 === auth.uid ? 'white' : 'black',
                        padding: '10px 15px',
                        borderRadius: '10px',
                        maxWidth: '60%',
                        fontSize: '16px',
                        marginBottom: '10px',
                        marginLeft: msg.user_uid_1 === auth.uid ? 'auto' : '0',
                        marginRight: msg.user_uid_1 !== auth.uid ? 'auto' : '0',
                        textAlign: msg.user_uid_1 === auth.uid ? 'right' : 'left'
                      }}
                    >
                      {msg.message}
                      <div style={{ fontSize: '12px', marginTop: '5px' }}>
                        {new Date(msg.createdate).toLocaleTimeString()}
                      </div>
                    </div>
                  ))
              ) : (
                <div style={{ color: '#888' }}>Start a chat by clicking a user</div>
              )
            }
          </div>

          {/* Chat Input Section */}
          {
            chatStarted && (
              <div style={{
                display: 'flex',
                padding: '15px 20px',
                borderTop: '1px solid #ddd',
                backgroundColor: '#f1f1f1'
              }}>
                <textarea
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder='Write your message...'
                  style={{
                    flex: 1,
                    resize: 'none',
                    padding: '10px',
                    fontSize: '16px',
                    borderRadius: '5px',
                    border: '1px solid #ccc',
                    marginRight: '10px',
                    height: '60px'
                  }}
                />
                <button
                  style={{
                    padding: '12px 24px',
                    fontSize: '16px',
                    backgroundColor: '#007bff',
                    color: 'white',
                    border: 'none',
                    cursor: 'pointer',
                    borderRadius: '5px'
                  }}
                  onClick={submitmessage}
                >
                  Send
                </button>
              </div>
            )
          }
        </div>
      </div>
    </div>
  );
};

export default Index;
// import React, { useEffect, useState, useRef } from 'react';
// import Header from '../../Components/Layout/Header';
// import { useDispatch, useSelector } from 'react-redux';
// import { Getrealtimeconverstion, getRealtimeUser, MessageAddToDatabase } from '../../Actions';
// import Peer from 'simple-peer';
// import { db } from '../../firebase';

// const Index = () => {
//   const dispatch = useDispatch();
//   const auth = useSelector(state => state.auth);
//   const user = useSelector(state => state.user);
//   const [chatStarted, setChatStarted] = useState(false);
//   const [chatUserName, setChatUserName] = useState('');
//   const [message, setMessage] = useState('');
//   const [userid, setUserid] = useState(null);
//   const [isVideoCall, setIsVideoCall] = useState(false);

//   const localVideoRef = useRef(null);
//   const remoteVideoRef = useRef(null);
//   const peerRef = useRef(null);
//   const connectionRef = useRef(null);

//   useEffect(() => {
//     dispatch(getRealtimeUser(auth.uid));
//   }, [auth.uid, dispatch]);

//   useEffect(() => {
//     const interval = setInterval(() => {
//       if (chatStarted && userid) {
//         const Bothuserid = {
//           user_uid_1: auth.uid,
//           user_uid_2: userid,
//         };
//         dispatch(Getrealtimeconverstion({ Bothuserid }));
//       }
//     }, 1000);
//     return () => clearInterval(interval);
//   }, [chatStarted, userid, auth.uid, dispatch]);

//   const initChat = (user) => {
//     setChatStarted(true);
//     setChatUserName(user.username);
//     setUserid(user.uid);
//     const Bothuserid = {
//       user_uid_1: auth.uid,
//       user_uid_2: user.uid,
//     };
//     dispatch(Getrealtimeconverstion({ Bothuserid }));
//   };

//   const submitmessage = () => {
//     const message_obj = {
//       user_uid_1: auth.uid,
//       user_uid_2: userid,
//       message,
//       createdate: new Date().toISOString(),
//     };
//     dispatch(MessageAddToDatabase(message_obj));
//     setMessage('');
//   };

//   const startVideoCall = () => {
//     setIsVideoCall(true);

//     // Create peer connection and offer to start video call
//     const peer = new Peer({
//       initiator: true,
//       trickle: false,
//       stream: null,
//     });

//     peerRef.current = peer;

//     // Get access to the user's webcam and microphone
//     navigator.mediaDevices.getUserMedia({ video: true, audio: true })
//       .then(stream => {
//         // Display local video
//         localVideoRef.current.srcObject = stream;
//         peerRef.current.addStream(stream);
//       })
//       .catch(err => console.log(err));

//     // Listen for signal from peer
//     peer.on('signal', data => {
//       // Send the signal data to the other user via Firebase Firestore
//       db.collection('video_calls').doc(userid).set({
//         offer: data,
//         from: auth.uid,
//       });
//     });

//     // Listen for the remote stream (when the peer connects)
//     peer.on('stream', stream => {
//       remoteVideoRef.current.srcObject = stream;
//     });
//   };

//   const receiveCall = (signalData) => {
//     const peer = new Peer({
//       initiator: false,
//       trickle: false,
//       stream: null,
//     });

//     peerRef.current = peer;

//     // Get access to the user's webcam and microphone
//     navigator.mediaDevices.getUserMedia({ video: true, audio: true })
//       .then(stream => {
//         localVideoRef.current.srcObject = stream;
//         peerRef.current.addStream(stream);
//         peer.signal(signalData);  // Pass the received signal to the peer
//       })
//       .catch(err => console.log(err));

//     peer.on('stream', stream => {
//       remoteVideoRef.current.srcObject = stream;
//     });
//   };

//   useEffect(() => {
//     // Listen for incoming signaling data (offer or answer)
//     const unsubscribe = db.collection('video_calls').doc(auth.uid)
//       .onSnapshot(doc => {
//         const data = doc.data();
//         if (data && data.offer) {
//           // If we receive an offer, it's our turn to answer
//           receiveCall(data.offer);
//         }
//       });
//     return () => unsubscribe();
//   }, [auth.uid]);

//   return (
//     <div>
//       <Header />
//       <div style={{ display: 'flex', height: '100vh', fontFamily: 'Arial, sans-serif', backgroundColor: '#f8f9fa' }}>
        
//         {/* User List Section */}
//         <div style={{ width: '20%', backgroundColor: '#ffffff', color: 'black', padding: '20px', boxShadow: '2px 0 5px rgba(0, 0, 0, 0.1)', overflowY: 'auto' }}>
//           <h3>Users</h3>
//           <ul style={{ listStyle: 'none', padding: 0 }}>
//             {user.user && user.user.length > 0 ? (
//               user.user.map((usr) => (
//                 <div
//                   key={usr.uid}
//                   style={{
//                     padding: '10px 0',
//                     borderBottom: '1px solid #ddd',
//                     cursor: 'pointer',
//                     backgroundColor: usr.uid === userid ? '#f5deb3' : 'transparent'
//                   }}
//                   onClick={() => initChat(usr)}
//                 >
//                   {usr.username} <span style={{ color: usr.isOnline ? 'green' : 'red' }}> ● {usr.isOnline ? 'Online' : 'Offline'}</span>
//                 </div>
//               ))
//             ) : (
//               <li>No users found</li>
//             )}
//           </ul>
//         </div>

//         {/* Main Chat Section */}
//         <div style={{
//           display: 'flex',
//           flexDirection: 'column',
//           width: '80%',
//           height: '100%',
//           backgroundColor: '#ffffff',
//           boxShadow: '-2px 0 5px rgba(0, 0, 0, 0.1)',
//           borderRadius: '10px',
//           overflow: 'hidden',
//           position: 'relative'
//         }}>
//           {/* Chat Header */}
//           <div style={{ padding: '20px', borderBottom: '1px solid #ddd' }}>
//             <h4>Chatting with: {chatStarted ? chatUserName : "No one"}</h4>
//             <button onClick={startVideoCall}>Start Video Call</button>
//           </div>

//           {/* Video Call Section */}
//           {isVideoCall && (
//             <div style={{ display: 'flex', justifyContent: 'space-around', padding: '10px' }}>
//               <video ref={localVideoRef} autoPlay muted style={{ width: '40%', borderRadius: '10px' }} />
//               <video ref={remoteVideoRef} autoPlay style={{ width: '40%', borderRadius: '10px' }} />
//             </div>
//           )}

//           {/* Chat Messages Area */}
//           <div style={{ flex: 1, padding: '20px', overflowY: 'auto' }}>
//             {
//               chatStarted && user.conversation && user.conversation.length > 0 ? (
//                 user.conversation
//                   .filter(msg =>
//                     (msg.user_uid_1 === auth.uid && msg.user_uid_2 === userid) ||
//                     (msg.user_uid_2 === auth.uid && msg.user_uid_1 === userid)
//                   )
//                   .sort((a, b) => new Date(a.createdate) - new Date(b.createdate))
//                   .map((msg, index) => (
//                     <div
//                       key={index}
//                       style={{
//                         backgroundColor: msg.user_uid_1 === auth.uid ? '#007bff' : '#e1f5fe',
//                         color: msg.user_uid_1 === auth.uid ? 'white' : 'black',
//                         padding: '10px 15px',
//                         borderRadius: '10px',
//                         maxWidth: '60%',
//                         fontSize: '16px',
//                         marginBottom: '10px',
//                         marginLeft: msg.user_uid_1 === auth.uid ? 'auto' : '0',
//                         marginRight: msg.user_uid_1 !== auth.uid ? 'auto' : '0',
//                         textAlign: msg.user_uid_1 === auth.uid ? 'right' : 'left'
//                       }}
//                     >
//                       {msg.message}
//                       <div style={{ fontSize: '12px', marginTop: '5px' }}>
//                         {new Date(msg.createdate).toLocaleTimeString()}
//                       </div>
//                     </div>
//                   ))
//               ) : (
//                 <div style={{ color: '#888' }}>Start a chat by clicking a user</div>
//               )
//             }
//           </div>

//           {/* Chat Input Section */}
//           {
//             chatStarted && (
//               <div style={{
//                 display: 'flex',
//                 padding: '15px 20px',
//                 borderTop: '1px solid #ddd',
//                 backgroundColor: '#f1f1f1'
//               }}>
//                 <textarea
//                   value={message}
//                   onChange={(e) => setMessage(e.target.value)}
//                   placeholder='Write your message...'
//                   style={{
//                     flex: 1,
//                     resize: 'none',
//                     padding: '10px',
//                     fontSize: '16px',
//                     borderRadius: '5px',
//                     border: '1px solid #ccc',
//                     marginRight: '10px',
//                     height: '60px'
//                   }}
//                 />
//                 <button
//                   style={{
//                     padding: '12px 24px',
//                     fontSize: '16px',
//                     backgroundColor: '#007bff',
//                     color: 'white',
//                     border: 'none',
//                     cursor: 'pointer',
//                     borderRadius: '5px'
//                   }}
//                   onClick={submitmessage}
//                 >
//                   Send
//                 </button>
//               </div>
//             )
//           }
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Index;
