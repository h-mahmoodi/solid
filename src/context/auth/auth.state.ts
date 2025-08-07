import {
  AuthStatus,
  type AuthContextState,
  type AuthStateIdle,
} from "./auth.type";

export const authInitialState: AuthStateIdle = {
  status: AuthStatus.IDLE,
  token: undefined,
  user: undefined,
  error: undefined,
};

export const initialContextState: AuthContextState = {
  state: { ...authInitialState },
  dispatch: () => undefined,
};
