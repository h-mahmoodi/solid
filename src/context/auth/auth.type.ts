//Auth State Types
export enum AuthStatus {
  IDLE = "IDLE",
  LOADING = "LOADING",
  AUTHENTICATED = "AUTHENTICATED ",
  ERROR = "ERROR",
}

export type User = { name: string; email: string };

export type AuthStateIdle = {
  status: AuthStatus.IDLE;
  token: undefined;
  user: undefined;
  error: undefined;
};

export type AuthStateLoading = {
  status: AuthStatus.LOADING;
  token: undefined;
  user: undefined;
  error: undefined;
};

export type AuthStateAuthenticated = {
  status: AuthStatus.AUTHENTICATED;
  token: string;
  user: User;
  error: undefined;
};

export type AuthStateError = {
  status: AuthStatus.ERROR;
  token: undefined;
  user: undefined;
  error: string;
};

export type AuthState =
  | AuthStateIdle
  | AuthStateLoading
  | AuthStateAuthenticated
  | AuthStateError;

// Auth Action Types
export enum AuthActionType {
  LOGIN_REQUEST = "AUTH_REQUEST",
  LOGIN_SUCCESS = "LOGIN_SUCCESS",
  LOGIN_ERROR = "LOGIN_ERROR",
  LOGOUT = "LOGOUT",
}

export type AuthLoginRequestAction = {
  type: AuthActionType.LOGIN_REQUEST;
  payload?: undefined;
};

export type AuthLoginSuccessPayload = { token: string; user: User };
export type AuthLoginSuccessAction = {
  type: AuthActionType.LOGIN_SUCCESS;
  payload: AuthLoginSuccessPayload;
};

export type AuthLoginErrorPayload = { error: string };
export type AuthLoginErrorAction = {
  type: AuthActionType.LOGIN_ERROR;
  payload: AuthLoginErrorPayload;
};

export type AuthLogoutAction = {
  type: AuthActionType.LOGOUT;
  payload?: undefined;
};

export type AuthAction =
  | AuthLoginRequestAction
  | AuthLoginSuccessAction
  | AuthLoginErrorAction
  | AuthLogoutAction;

export type AuthActionByAuthActionType<T extends AuthActionType> = Extract<
  AuthAction,
  { type: T }
>;

export type AuthActionHandlerMap = {
  [T in AuthActionType]: (
    state: AuthState,
    action: AuthActionByAuthActionType<T>
  ) => AuthState;
};

export type AuthContextState = {
  state: AuthState;
  dispatch: React.Dispatch<AuthAction>;
};
