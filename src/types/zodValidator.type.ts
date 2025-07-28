import { type ZodFormattedError } from "zod";

export enum ZodValidationResultStatus {
  SUCCESS = "success",
  ERROR = "error",
}

export type ZodValidationResultSuccess<T> = {
  status: ZodValidationResultStatus.SUCCESS;
  data: T;
  error: undefined;
};

export type ZodValidationResultError<T> = {
  status: ZodValidationResultStatus.ERROR;
  data: undefined;
  error: ZodFormattedError<T, string>;
};

export type ZodValidationResult<T> =
  | ZodValidationResultSuccess<T>
  | ZodValidationResultError<T>;
