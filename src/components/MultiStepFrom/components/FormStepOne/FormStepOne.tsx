import {
  useMemo,
  useState,
  type ChangeEvent,
  type FC,
  type FormEvent,
} from "react";
import { FormInput } from "@/components/ui/FormInput/FormInput";
import { Button } from "@/components/ui/Button/Button";
import { zodValidator } from "@/utils/zodValidator/zodValidator.util";
import { formStepOneSchema } from "@/schemas/multiStepForm.schema";
import { ZodValidationResultStatus } from "@/types/zodValidator.type";
import type {
  FormOneField,
  FormState,
  FormStepOneHandlerProps,
  MultipleFormState,
} from "@/types/MultiStepForm.type";

type FormStepOneProps = {
  formData: MultipleFormState;
  onNext: (values: FormStepOneHandlerProps) => void;
};

export const FormStepOne: FC<FormStepOneProps> = ({ formData, onNext }) => {
  const initialFormState = useMemo<FormState<FormOneField>>(
    () => ({
      email: {
        value: formData.email || "",
        error: undefined,
      },
      password: {
        value: "",
        error: undefined,
      },
    }),
    [formData.email]
  );
  const [state, setState] = useState<FormState<FormOneField>>(initialFormState);

  const handleNext = (e: FormEvent) => {
    e.preventDefault();
    const email = state.email.value.trim();
    const password = state.password.value;
    const validationResult = zodValidator(
      { email, password },
      formStepOneSchema
    );
    if (validationResult.status === ZodValidationResultStatus.ERROR) {
      setState((prev) => ({
        email: {
          ...prev.email,
          error: validationResult.error.email?._errors[0],
        },
        password: {
          ...prev.password,
          error: validationResult.error.password?._errors[0],
        },
      }));
      return;
    }
    setState(initialFormState);
    onNext(validationResult.data);
  };

  const onChangeHandler =
    (field: FormOneField) => (e: ChangeEvent<HTMLInputElement>) => {
      setState((prev) => ({
        ...prev,
        [field]: { value: e.target.value, error: undefined },
      }));
    };
  return (
    <form onSubmit={handleNext}>
      <FormInput
        label="Email"
        placeholder="Email"
        name="email"
        value={state.email.value}
        onChange={onChangeHandler("email")}
        error={state.email.error}
        type="email"
      />
      <FormInput
        label="Password"
        placeholder="Password"
        name="password"
        value={state.password.value}
        onChange={onChangeHandler("password")}
        error={state.password.error}
        type="password"
      />
      <Button type="submit">Next</Button>
    </form>
  );
};
