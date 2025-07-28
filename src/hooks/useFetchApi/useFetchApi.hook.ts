import { useCallback, useEffect, useRef, useState } from "react";
import { HttpResponseStatus } from "@/types/fetchApi.type";
import { isErrorInstanceOfError } from "@/utils/errorHandler/errorHandler";
import { fetchApi } from "@/utils/fetchApi/fetchApi.util";
import { useDeepCompareMemo } from "@/hooks/useDeepCompareMemo/useDeepCompareMemo.hook";
import {
  UseFetchApiStatus,
  type UseFetchApiProps,
  type UseFetchApiState,
} from "@/types/useFetchApi.type";

const RETRY_DELAY = 500;

export const useFetchApi = <RequestBody, ResponseData>({
  request,
  options: {
    autoFetch = true,
    onSuccess,
    onError,
    throwOnError = false,
    retry = 0,
  } = {},
}: UseFetchApiProps<RequestBody, ResponseData>) => {
  const [state, setState] = useState<UseFetchApiState<ResponseData>>({
    status: UseFetchApiStatus.IDLE,
    error: undefined,
    data: undefined,
  });

  const stableRequest = useDeepCompareMemo(request);

  const abortControllerRef = useRef<AbortController | null>(null);
  const retryRef = useRef<number>(0);
  const isSuccessRef = useRef<boolean>(false);

  const cancelRequest = () => abortControllerRef.current?.abort();

  const fetcher = useCallback(async () => {
    setState({
      status: UseFetchApiStatus.LOADING,
      error: undefined,
      data: undefined,
    });

    cancelRequest();
    const abortController = new AbortController();
    abortControllerRef.current = abortController;

    try {
      const result = await fetchApi<RequestBody, ResponseData>({
        request: stableRequest,
        options: { throwOnError, signal: abortControllerRef.current.signal },
      });
      if (result.status === HttpResponseStatus.SUCCESS) {
        setState({
          status: UseFetchApiStatus.SUCCESS,
          error: undefined,
          data: result.data,
        });
        onSuccess?.(result.data);
        isSuccessRef.current = true;
        return;
      }
      if (result.status === HttpResponseStatus.ERROR) {
        setState({
          status: UseFetchApiStatus.ERROR,
          error: result.error,
          data: undefined,
        });
        onError?.(result.error);
        isSuccessRef.current = false;
        return;
      }
    } catch (error: unknown) {
      const errorMessage = isErrorInstanceOfError(error)
        ? error.message
        : "Unknown Error on useFetchApi";
      setState({
        status: UseFetchApiStatus.ERROR,
        error: errorMessage,
        data: undefined,
      });
      onError?.(errorMessage);
      isSuccessRef.current = false;
    }
  }, [stableRequest, onSuccess, onError, throwOnError]);

  const fetcherWithRetry = useCallback(async () => {
    retryRef.current = 0;
    isSuccessRef.current = false;
    while (retryRef.current <= retry && !isSuccessRef.current) {
      await fetcher();
      if (isSuccessRef.current) break;
      retryRef.current++;
      if (retryRef.current <= retry) {
        await new Promise((res) =>
          setTimeout(res, RETRY_DELAY * Math.pow(2, retryRef.current))
        );
      }
    }
  }, [fetcher, retry]);

  useEffect(() => {
    if (autoFetch) {
      fetcherWithRetry();
    }
  }, [autoFetch, fetcherWithRetry]);

  useEffect(() => {
    return cancelRequest;
  }, []);

  return {
    ...state,
    isIdle: state.status === UseFetchApiStatus.IDLE,
    isLoading: state.status === UseFetchApiStatus.LOADING,
    isSuccess: state.status === UseFetchApiStatus.SUCCESS,
    isError: state.status === UseFetchApiStatus.ERROR,
    refetch: fetcherWithRetry,
    cancel: cancelRequest,
  };
};
