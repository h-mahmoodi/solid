import { APP_URL } from "@/constants";
import {
  HttpRequestMethod,
  HttpResponseStatus,
  type FetchApiProps,
  type HttpResponse,
} from "@/types/fetchApi.type";
import {
  errorHandler,
  isErrorInstanceOfError,
} from "@/utils/errorHandler/errorHandler";

const defaultHeaders = {
  "Content-Type": "application/json",
};

const endPointGenerator = (path: string) => {
  return `${APP_URL}/${path.trim()}`;
};

export const fetchApi = async <RequestBody, ResponseData>({
  request: { path, method = HttpRequestMethod.GET, body, headers },
  options: { signal, throwOnError = false } = {},
}: FetchApiProps<RequestBody>): Promise<HttpResponse<ResponseData>> => {
  try {
    const response = await fetch(endPointGenerator(path), {
      method,
      body: body ? JSON.stringify(body) : undefined,
      headers: { ...defaultHeaders, ...headers },
      signal,
    });
    if (!response.ok) {
      throw new Error(`HTTP ${response.status}: ${response.statusText}`);
    }
    const contentType = response.headers.get("content-type");
    if (response.status !== 204 && !contentType?.includes("application/json")) {
      throw new Error("Expected JSON response but got none.");
    }

    const result = response.status === 204 ? undefined : await response.json();

    return {
      status: HttpResponseStatus.SUCCESS,
      data: result,
      error: undefined,
    };
  } catch (error: unknown) {
    const errorMessage = isErrorInstanceOfError(error)
      ? error.message
      : `Unknown FetchApi Error`;

    errorHandler({
      name: "FetchApi",
      message: errorMessage,
      params: { method, path, body },
      shouldThrow: throwOnError,
    });

    return {
      status: HttpResponseStatus.ERROR,
      data: undefined,
      error: errorMessage,
    };
  }
};
