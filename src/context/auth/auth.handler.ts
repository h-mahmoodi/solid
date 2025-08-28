import {
  AuthActionType,
  AuthStatus,
  type AuthActionHandlerMap,
  type AuthLoginErrorAction,
  type AuthLoginSuccessAction,
  type AuthState,
  type AuthStateAuthenticated,
  type AuthStateError,
  type AuthStateIdle,
  type AuthStateLoading,
} from "./auth.type";

const authLoginRequestActionHandler = (state: AuthState): AuthStateLoading => {
  return {
    ...state,
    status: AuthStatus.LOADING,
    user: undefined,
    token: undefined,
    error: undefined,
  };
};

const authLoginSuccessActionHandler = (
  state: AuthState,
  action: AuthLoginSuccessAction
): AuthStateAuthenticated => {
  return {
    ...state,
    status: AuthStatus.AUTHENTICATED,
    user: action.payload.user,
    token: action.payload.token,
    error: undefined,
  };
};

const authLoginErrorActionHandler = (
  state: AuthState,
  action: AuthLoginErrorAction
): AuthStateError => {
  return {
    ...state,
    status: AuthStatus.ERROR,
    user: undefined,
    token: undefined,
    error: action.payload.error,
  };
};

const authLogoutActionHandler = (state: AuthState): AuthStateIdle => {
  return {
    ...state,
    status: AuthStatus.IDLE,
    user: undefined,
    token: undefined,
    error: undefined,
  };
};

export const authActionHandler: AuthActionHandlerMap = {
  [AuthActionType.LOGIN_REQUEST]: authLoginRequestActionHandler,
  [AuthActionType.LOGIN_SUCCESS]: authLoginSuccessActionHandler,
  [AuthActionType.LOGIN_ERROR]: authLoginErrorActionHandler,
  [AuthActionType.LOGOUT]: authLogoutActionHandler,
};
