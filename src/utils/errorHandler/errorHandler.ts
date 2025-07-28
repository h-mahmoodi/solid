import type { ErrorHandlerProps } from "@/types/errorHandler.type";

export const isErrorInstanceOfError = (error: unknown): error is Error =>
  error instanceof Error;

export const errorHandler = ({
  name,
  message,
  params,
  shouldThrow = false,
}: ErrorHandlerProps): void => {
  const paramsToText = (): string => {
    if (!params) return "";
    return Object.entries(params)
      .map(([key, value]) => `${key}: ${String(value)}`)
      .join(", ");
  };
  const errorParts = [`Error | ${name}: ${message}`];
  if (params) {
    errorParts.push(`params: ${paramsToText()}`);
  }

  const errorMessage = errorParts.join(" | ");

  console.error(errorMessage);

  if (shouldThrow) {
    throw new Error(errorMessage);
  }
};
