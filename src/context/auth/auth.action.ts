import {
  AuthActionType,
  type AuthLoginErrorAction,
  type AuthLoginErrorPayload,
  type AuthLoginRequestAction,
  type AuthLoginSuccessAction,
  type AuthLoginSuccessPayload,
  type AuthLogoutAction,
} from "./auth.type";

const authLoginRequestAction = (): AuthLoginRequestAction => ({
  type: AuthActionType.LOGIN_REQUEST,
});

const authLoginSuccessAction = (
  payload: AuthLoginSuccessPayload
): AuthLoginSuccessAction => ({
  type: AuthActionType.LOGIN_SUCCESS,
  payload,
});

const authLoginErrorAction = (
  payload: AuthLoginErrorPayload
): AuthLoginErrorAction => ({
  type: AuthActionType.LOGIN_ERROR,
  payload,
});

const authLogoutAction = (): AuthLogoutAction => ({
  type: AuthActionType.LOGOUT,
});

export const authActions = {
  loginRequest: authLoginRequestAction,
  loginSuccess: authLoginSuccessAction,
  loginError: authLoginErrorAction,
  logout: authLogoutAction,
};
