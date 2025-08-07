import { authActionHandler } from "./auth.handler";
import { AuthActionType, type AuthAction, type AuthState } from "./auth.type";

export const authReducer = (state: AuthState, action: AuthAction) => {
  switch (action.type) {
    case AuthActionType.LOGIN_REQUEST: {
      return authActionHandler.loginRequest(state);
    }
    case AuthActionType.LOGIN_SUCCESS: {
      return authActionHandler.loginSuccess(state, action);
    }
    case AuthActionType.LOGIN_ERROR: {
      return authActionHandler.loginError(state, action);
    }
    case AuthActionType.LOGOUT: {
      return authActionHandler.logout(state);
    }
    default: {
      return state;
    }
  }
};
