import React, { useCallback } from "react";
import { type AuthAction, type User } from "../../context/auth/auth.type";
import { authActions } from "../../context/auth/auth.action";
import {
  removeFromLocalStorage,
  saveToLocalStorage,
} from "../../utils/storage/storage.util";

type Credentials = {
  username: string;
  email: string;
};

const AUTH_TOKEN_KEY = "AUTH_TOKEN";
const FAKE_TOKEN = "1234567890";

// const fakeCredentials = {
//   username: "hesam",
//   email: "hesam@test.com",
// };

enum FakeResponsetStatus {
  SUCCESS = "SUCCESS",
  ERROR = "ERROR",
}

type FakeResponseSuccess = {
  status: FakeResponsetStatus.SUCCESS;
  user: User;
  token: string;
  error: undefined;
};
type FakeResponseError = {
  status: FakeResponsetStatus.ERROR;
  user: undefined;
  token: undefined;
  error: string;
};
type FakeResponse = FakeResponseSuccess | FakeResponseError;

const fakeLoginRequest = (credentials: Credentials): FakeResponse => {
  if (
    credentials.username === "hesam" &&
    credentials.email === "hesam@test.com"
  ) {
    return {
      status: FakeResponsetStatus.SUCCESS,
      user: { name: credentials.username, email: credentials.email },
      token: FAKE_TOKEN,
      error: undefined,
    };
  }
  return {
    status: FakeResponsetStatus.ERROR,
    user: undefined,
    token: undefined,
    error: "Auth Response Error",
  };
};

const fakeCheckToken = (token: string): FakeResponse => {
  if (token === FAKE_TOKEN) {
    return {
      status: FakeResponsetStatus.SUCCESS,
      user: { name: "hesam", email: "hesam@test.com" },
      token: FAKE_TOKEN,
      error: undefined,
    };
  }
  return {
    status: FakeResponsetStatus.ERROR,
    user: undefined,
    token: undefined,
    error: "Auth Check Error",
  };
};

export const useAuth = (dispatch: React.Dispatch<AuthAction>) => {
  const login = useCallback(
    (credentials: Credentials) => {
      dispatch(authActions.AUTH_REQUEST());
      const userData = fakeLoginRequest(credentials);
      if (userData.status === FakeResponsetStatus.SUCCESS) {
        saveToLocalStorage(AUTH_TOKEN_KEY, userData.token);
        dispatch(
          authActions.LOGIN_SUCCESS({
            token: userData.token,
            user: userData.user,
          })
        );
      }
      if (userData.status === FakeResponsetStatus.ERROR) {
        dispatch(authActions.LOGIN_ERROR({ error: userData.error }));
      }
    },
    [dispatch]
  );

  const logout = useCallback(() => {
    removeFromLocalStorage(AUTH_TOKEN_KEY);
    dispatch(authActions.LOGOUT());
  }, [dispatch]);

  const check = useCallback(
    (token: string) => {
      dispatch(authActions.AUTH_REQUEST());
      const response = fakeCheckToken(token);
      if (response.status === FakeResponsetStatus.SUCCESS) {
        dispatch(
          authActions.LOGIN_SUCCESS({
            token: response.token,
            user: response.user,
          })
        );
      }
      if (response.status === FakeResponsetStatus.ERROR) {
        dispatch(authActions.LOGIN_ERROR({ error: response.error }));
      }
    },
    [dispatch]
  );

  return { login, logout, check };
};
