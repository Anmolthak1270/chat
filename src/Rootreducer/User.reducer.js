// import { userconstants } from "../Actions/Constant"

// const initialstate={
//     user:[],

// }

//  const Usereducer=(state = initialstate,action)=>{
//     switch(action.type){
//         case `${userconstants.GET_REALTIME_USERS_SUCCESS}`:
//             state={
//                 ...state,
//                 user:action.payload.users
//             }
//             break;
            
//     }
// }
// export default Usereducer;


import { collection, doc, getDoc, getDocs, query, where } from "firebase/firestore";
import { userconstants } from "../Actions/Constant";
import { db } from "../firebase";

const initialstate = {
    user: [],
    converstion:[],
};

const Usereducer = (state = initialstate, action) => {
    switch (action.type) {
        case `${userconstants.GET_REALTIME_USERS_SUCCESS}`:
        console.log('${userconstants.GET_REALTIME_USERS_SUCCESS}',userconstants.GET_REALTIME_USERS_SUCCESS,action.payload.users)   
        return {
                ...state,
                user: action.payload.users
            };


            case userconstants.GET_REALTIME_CONVERSATION_REQUEST:
  return {
    ...state,
    // loading: true,
    error: null,
  };

case userconstants.GET_REALTIME_CONVERSATION_SUCCESS:
  return {
    ...state,
    // loading: false,
    conversation: action.payload,
    error: null,
  };

case userconstants.GET_REALTIME_CONVERSATION_FAILURE:
  return {
    ...state,
    // loading: false,
    error: action.payload,
  };


        default:
            return state; // Always return state if no case matches
    }
};

export default Usereducer;


// export const Getrealtimeconverstion = async({ Bothuserid })=>{
//     const user = Bothuserid;
//     console.log('converstion start', { Bothuserid })
//     return async dispatch =>{
// try{
//     const q = query(collection,(db,'conversation'),where('participants','in',          [user.uid_1, user.uid_2],
//     [user.uid_2, user.uid_1],))
// const conversation = [];


//     const querySnapshot = await getDoc(q)
//      querySnapshot.forEach(doc => {

//         if(doc.data().user_uid_1==user.user_uid_1 && doc.data().user_uid_2 == user.user_uid_2
//         || doc.data().user_uid_2==user.user_uid_2 && doc.data().user_uid_1 == user.user_uid_1
//         )
//         conversation.push(doc.data())
//      });
//      console.log('conversation between user ', conversation)

//     //  dispatch({
//     //     type:'Get_realtime_converstion',
//     //     payload:message,
//     //  })



//     // ---------------------------------
// // this is another approch given below
//     // const q1 = query(
//     //     collection(db, 'conversation'),
//     //     where('senderId', '==', user.uid_1),
//     //     where('receiverId', '==', user.uid_2)
//     //   );
      
//     //   const q2 = query(
//     //     collection(db, 'conversation'),
//     //     where('senderId', '==', user.uid_2),
//     //     where('receiverId', '==', user.uid_1)
//     //   );
      
//       // Fetch both directions and merge
//     //   -------------------------------------
// }catch(error){
//     console.error('Error fetching conversation:', error);

// }

//     }
// }

  