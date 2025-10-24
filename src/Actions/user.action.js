// import { Firestore,collection,getDocs } from "firebase/firestore"
// import { userconstants } from "./Constant"
// import firebase, { db } from '../firebase'
// export const getrealtimeuser=()=>{
//     return async dispatch =>{
// dispatch({type:userconstants.GET_REALTIME_USERS})
// const database = db;
// try {
//     const querySnapshot = await getDocs(collection(database, "users"));
//     querySnapshot.forEach((doc) => {
//         console.log(doc.id, " => ", doc.data());
//     });
//     return querySnapshot.docs.map(doc => doc.data());
// } catch (error) {
//     console.error("Error fetching users:", error);
// }


//     }
// }

// import { getFirestore, collection, getDocs,where } from "firebase/firestore";
// import { userconstants } from "./Constant";
// import { db } from "../firebase"; // Ensure correct import of Firestore instance

// export const getRealtimeUser = (uid) => {
//     return async (dispatch) => {
//         dispatch({ type: userconstants.GET_REALTIME_USERS });

//         try {
//             const querySnapshot = await getDocs(collection(db, "users"));
            
//             const users = querySnapshot.docs.map((doc) => ({
//                 id: doc.id,
//                 ...doc.data(),
//             }));
//         dispatch({type:`${userconstants.GET_REALTIME_USERS_SUCCESS}`,
//             payload:users
//         })
//             console.log("Fetched Users:", users);
//             return users;
//         } catch (error) {
//             console.error("Error fetching users:", error);
//         }
//     };
// };
import { getFirestore, collection, getDocs, where, query, setDoc, doc, serverTimestamp,addDoc } from "firebase/firestore";
import { userconstants } from "./Constant";
import { db } from "../firebase"; // Ensure correct import of Firestore instance

export const getRealtimeUser = () => {
    return async (dispatch) => {
        dispatch({ type: userconstants.GET_REALTIME_USERS });

        try {
            const querySnapshot = await getDocs(collection(db, "users"));
            const uid = JSON.parse(localStorage.getItem("user"));
               console.log('object,',uid.uid)
            const users = [];
            querySnapshot.forEach((doc) => {
                if (doc.data().uid !== uid.uid) {
                    console.log('uid,uid',uid.uid)
                    users.push(doc.data());
                }
            });
            console.log('userr data',users)
            dispatch({
                type: `${userconstants.GET_REALTIME_USERS_SUCCESS}`,
                payload: {users},
            });
            
            return users;
        } catch (error) {
            console.error("Error fetching users:", error);
            dispatch({
                // type: `${userconstants.GET_REALTIME_USERS_FAILURE}`,
                payload: error.message,
            });
        }
    };
};


// import { collection, addDoc, serverTimestamp } from 'firebase/firestore'
// import { db } from '../firebase' // adjust path to your firebase config

export const MessageAddToDatabase = (message) => {
  return async (dispatch) => {
    try {
      const docRef = await addDoc(collection(db, 'conversation'), {
        ...message,
        isview: false,
        createdate: serverTimestamp(),
      })
      console.log('Message added with ID:', docRef.id)
    } catch (error) {
      console.error('Error adding message:', error)
    }
  }
}
// export const Getrealtimeconverstion = ({ Bothuserid }) => {
//     return async dispatch => {
//       try {
//         console.log('🔍 Fetching conversations for:', Bothuserid);
  
//         const convRef = collection(db, 'conversation');
  
//         const q1 = query(
//           convRef,
//           where('user_uid_1', '==', Bothuserid.user_uid_1),
//           where('user_uid_2', '==', Bothuserid.user_uid_2)
//         );
  
//         const q2 = query(
//           convRef,
//           where('user_uid_1', '==', Bothuserid.user_uid_2),
//           where('user_uid_2', '==', Bothuserid.user_uid_1)
//         );
  
//         const [snap1, snap2] = await Promise.all([
//           getDocs(q1),
//           getDocs(q2)
//         ]);
  
//         const conversation = [];
  
//         snap1.forEach(doc => conversation.push(doc.data()));
//         snap2.forEach(doc => conversation.push(doc.data()));
  
//         console.log('✅ Conversation data:', conversation);
  
//         // dispatch({
//         //   type: 'Get_realtime_converstion',
//         //   payload: conversation,
//         // });
  
//       } catch (error) {
//         console.error('❌ Error fetching conversation:', error.message || error);
//       }
//     };
//   };
export const Getrealtimeconverstion = ({ Bothuserid }) => {
    return async dispatch => {
      dispatch({ type: 'GET_REALTIME_CONVERSATION_REQUEST' }); // 🟡 Request Start
  
      try {
        console.log('🔍 Fetching conversations for:', Bothuserid);
  
        const convRef = collection(db, 'conversation');
  
        const q1 = query(
          convRef,
          where('user_uid_1', '==', Bothuserid.user_uid_1),
          where('user_uid_2', '==', Bothuserid.user_uid_2)
        );
  
        const q2 = query(
          convRef,
          where('user_uid_1', '==', Bothuserid.user_uid_2),
          where('user_uid_2', '==', Bothuserid.user_uid_1)
        );
  
        const [snap1, snap2] = await Promise.all([
          getDocs(q1),
          getDocs(q2)
        ]);
  
        const conversation = [];
  
        // snap1.forEach(doc => conversation.push(doc.data()));
        // snap2.forEach(doc => conversation.push(doc.data()));
        snap1.forEach(doc => {
            const data = doc.data();
            if (data.createdate && typeof data.createdate.toDate === 'function') {
              data.createdate = data.createdate.toDate().toISOString(); // or `.getTime()` for timestamp
            }
            conversation.push(data);
          });
          
          snap2.forEach(doc => {
            const data = doc.data();
            if (data.createdate && typeof data.createdate.toDate === 'function') {
              data.createdate = data.createdate.toDate().toISOString();
            }
            conversation.push(data);
          });
          
        console.log('✅ Conversation data:', conversation);
  
        dispatch({
          type: userconstants.GET_REALTIME_CONVERSATION_SUCCESS, // 🟢 Success
          payload: conversation,
        });
  
      } catch (error) {
        console.error('❌ Error fetching conversation:', error.message || error);
  
        dispatch({
          type: userconstants.GET_REALTIME_CONVERSATION_FAILURE, // 🔴 Failure
          payload: error.message || 'Something went wrong fetching conversations',
        });
      }
    };
  };
  