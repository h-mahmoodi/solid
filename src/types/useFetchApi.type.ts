import type { HttpRequest } from "./fetchApi.type";

export enum UseFetchApiStatus {
  IDLE = "idle",
  LOADING = "loading",
  SUCCESS = "success",
  ERROR = "error",
}

export type UseFetchApiOption<ResponseData> = {
  autoFetch?: boolean;
  onSuccess?: (data: ResponseData) => void;
  onError?: (error: string) => void;
  throwOnError?: boolean;
  retry?: number;
};

export type UseFetchApiStateIdle = {
  status: UseFetchApiStatus.IDLE;
  error: undefined;
  data: undefined;
};

export type UseFetchApiStateLoading = {
  status: UseFetchApiStatus.LOADING;
  error: undefined;
  data: undefined;
};

export type UseFetchApiStateSuccess<T> = {
  status: UseFetchApiStatus.SUCCESS;
  error: undefined;
  data: T;
};

export type UseFetchApiStateError = {
  status: UseFetchApiStatus.ERROR;
  error: string;
  data: undefined;
};

export type UseFetchApiState<T> =
  | UseFetchApiStateIdle
  | UseFetchApiStateLoading
  | UseFetchApiStateSuccess<T>
  | UseFetchApiStateError;

export type UseFetchApiProps<RequestBody, ResponseData> = {
  request: HttpRequest<RequestBody>;
  options?: UseFetchApiOption<ResponseData>;
};
