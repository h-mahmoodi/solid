export type FormOneField = "email" | "password";
export type FormTwoField = "firstName" | "lastName" | "age";

export type FormFieldValue = {
  value: string;
  error: string | undefined;
};

export type FormState<T extends string> = Record<T, FormFieldValue>;

export type FormStepOneHandlerProps = { email: string; password: string };
export type FormStepTwoHandlerProps = {
  firstName: string;
  lastName: string;
  age: number;
};
export type MultipleFormState = FormStepOneHandlerProps &
  FormStepTwoHandlerProps;

export enum FormStep {
  STEP_ONE = "stepOne",
  STEP_TWO = "stepTwo",
  STEP_SUBMIT = "stepSubmit",
}
