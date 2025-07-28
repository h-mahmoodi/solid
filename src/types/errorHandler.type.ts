export type ErrorHandlerProps = {
  name: string;
  message: string;
  params?: Record<string, unknown>;
  shouldThrow?: boolean;
};
