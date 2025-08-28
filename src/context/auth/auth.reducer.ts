import { authActionHandler } from "./auth.handler";
import {
  AuthActionType,
  type AuthAction,
  type AuthActionByAuthActionType,
  type AuthState,
} from "./auth.type";

const resolver = <T extends AuthActionType>(
  state: AuthState,
  action: AuthActionByAuthActionType<T>
) => {
  const handler = authActionHandler[action.type];
  if (!handler) {
    return state;
  }
  return handler(state, action);
};

export const authReducer = (state: AuthState, action: AuthAction) => {
  return resolver(state, action);
};

// switch (action.type) {
//   case AuthActionType.LOGIN_REQUEST: {
//     // return authActionHandler.loginRequest(state);
//     // return authActionHandler[AuthActionType.LOGIN_REQUEST](state);
//     return resolver(action.type)(state, action);
//   }
//   case AuthActionType.LOGIN_SUCCESS: {
//     // return authActionHandler.loginSuccess(state, action);
//     return authActionHandler[AuthActionType.LOGIN_SUCCESS](state, action);
//   }
//   case AuthActionType.LOGIN_ERROR: {
//     // return authActionHandler.loginError(state, action);
//     return authActionHandler[AuthActionType.LOGIN_ERROR](state, action);
//   }
//   case AuthActionType.LOGOUT: {
//     // return authActionHandler.logout(state);
//     return authActionHandler[AuthActionType.LOGOUT](state);
//   }
//   default: {
//     return state;
//   }
// }
