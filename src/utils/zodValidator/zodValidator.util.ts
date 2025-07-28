import {
  ZodValidationResultStatus,
  type ZodValidationResult,
} from "@/types/zodValidator.type";
import type { ZodType } from "zod";

export const zodValidator = <T>(
  value: unknown,
  schema: ZodType<T>
): ZodValidationResult<T> => {
  const result = schema.safeParse(value);
  if (result.success) {
    return {
      status: ZodValidationResultStatus.SUCCESS,
      data: result.data,
      error: undefined,
    };
  }
  const formattedErrors = result.error.format();
  return {
    status: ZodValidationResultStatus.ERROR,
    data: undefined,
    error: formattedErrors,
  };
};
