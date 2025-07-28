export enum HttpRequestMethod {
  GET = "GET",
  POST = "POST",
  PATCH = "PATCH",
  DELETE = "DELETE",
}

export type HttpRequest<T = undefined> = {
  path: string;
  method?: HttpRequestMethod;
  body?: T;
  headers?: Record<string, string>;
};

export type FetchApiOptions = {
  signal?: AbortSignal;
  throwOnError?: boolean;
};

export type FetchApiProps<T> = {
  request: HttpRequest<T>;
  options?: FetchApiOptions;
};

export enum HttpResponseStatus {
  SUCCESS = "success",
  ERROR = "error",
}

type HttpSuccessResponse<T> = {
  status: HttpResponseStatus.SUCCESS;
  data: T;
  error?: undefined;
};
type HttpErrorResponse = {
  status: HttpResponseStatus.ERROR;
  data?: undefined;
  error: string;
};

export type HttpResponse<ResponseData> =
  | HttpSuccessResponse<ResponseData>
  | HttpErrorResponse;
