
import { Authdispatch_const } from "../Actions/Constant"

const initialstate = {
    Name:'',
    email:'',
    authenticating:false,
    aunthenticated:false,
    uid:'',
    error:null,
    

}



export default(state=initialstate,action)=>{
    switch(action.type){
        case `${Authdispatch_const.USER_LOGIN}`:
            console.log(`${Authdispatch_const.USER_LOGIN}`)
            state = {
                ...state,
                authenticating:true,
                // aunthenticated:true
            }
            break;
case `${Authdispatch_const.REGISTER_SUCCESS}`:
  state={
    ...state,
    authenticating:true,
    Name:action.payload.username!=undefined?action.payload.username:action.payload.firstname,
    email:action.payload.email

  }
  break;

            case `${Authdispatch_const.SIGNUP_SUCCESS}`:
                console.log(`${Authdispatch_const.SIGNUP_SUCCESS}`)

                state ={
                    ...state,
                    // user:action.payload.username,
                    aunthenticated:true,
                    authenticating:true,
                    Name:action.payload.username!=undefined?action.payload.username:action.payload.firstname,
                    email:action.payload.email,
                    uid:action.payload.uid
                }
                console.log('state',state)
                break;

                case `${Authdispatch_const.SIGNUP_FAILURE}`:
                    console.log(`${Authdispatch_const.SIGNUP_FAILURE}`)

                 
                state = {
                        ...state,
                        error:action.payload.error,
                        authenticating:false,
                        aunthenticated:false,
                    }
               break;

               case `${Authdispatch_const.USER_LOGOUT}`:
                console.log('object',Authdispatch_const.USER_LOGOUT);
                break;

                case `${Authdispatch_const.USER_LOGOUT_SUCCESS}`:
                    state = {
                        ...state,
                        aunthenticated:false,
                    }
                    break;
                    case`${Authdispatch_const.USER_LOGOUT_FAILURE}`:
                    state = {
                        ...state,
                        error:action.payload.error
                    }
                    break;
    }
    return state
}
