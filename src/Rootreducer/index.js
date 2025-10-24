// export default ()=>{
//     return{user:'Anmol'}
// }

// const initialState = {
//     user: 'Anmol',
// };

// export default (state = initialState, action) => {
//     switch (action.type) {
//         default:
//             return state;
//     }
// };

import { combineReducers } from "redux";
import authreducer from "./authreducer";
import Usereducer from "./User.reducer";
const rootreducer =combineReducers({
    auth:authreducer,
    user:Usereducer,
})
export default rootreducer;