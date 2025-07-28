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
import { formStepTwoSchema } from "@/schemas/multiStepForm.schema";
import { ZodValidationResultStatus } from "@/types/zodValidator.type";
import type {
  FormState,
  FormStepTwoHandlerProps,
  FormTwoField,
  MultipleFormState,
} from "@/types/MultiStepForm.type";

type FormStepTwoProps = {
  formData: MultipleFormState;
  onNext: (values: FormStepTwoHandlerProps) => void;
  onBack: () => void;
};

export const FormStepTwo: FC<FormStepTwoProps> = ({
  formData,
  onNext,
  onBack,
}) => {
  const initialFormState: FormState<FormTwoField> = useMemo(
    () => ({
      firstName: {
        value: formData.firstName || "",
        error: undefined,
      },
      lastName: {
        value: formData.lastName || "",
        error: undefined,
      },
      age: {
        value: formData.age !== undefined ? String(formData.age) : "",
        error: undefined,
      },
    }),
    [formData.firstName, formData.lastName, formData.age]
  );
  const [state, setState] = useState<FormState<FormTwoField>>(initialFormState);

  const handleNext = (e: FormEvent) => {
    e.preventDefault();
    const firstName = state.firstName.value.trim();
    const lastName = state.lastName.value.trim();
    const age = state.age.value ? Number(state.age.value) : 0;
    const validationResult = zodValidator(
      { firstName, lastName, age },
      formStepTwoSchema
    );
    if (validationResult.status === ZodValidationResultStatus.ERROR) {
      setState((prev) => ({
        firstName: {
          ...prev.firstName,
          error: validationResult.error.firstName?._errors[0],
        },
        lastName: {
          ...prev.lastName,
          error: validationResult.error.lastName?._errors[0],
        },
        age: {
          ...prev.age,
          error: validationResult.error.age?._errors[0],
        },
      }));
      return;
    }
    setState(initialFormState);
    onNext(validationResult.data);
  };

  const onChangeHandler =
    (field: FormTwoField) => (e: ChangeEvent<HTMLInputElement>) => {
      setState((prev) => ({
        ...prev,
        [field]: { value: e.target.value, error: undefined },
      }));
    };
  return (
    <form onSubmit={handleNext}>
      <FormInput
        label="FirstName"
        placeholder="FirstName"
        name="firstName"
        value={state.firstName.value}
        onChange={onChangeHandler("firstName")}
        error={state.firstName.error}
        type="text"
      />
      <FormInput
        label="LastName"
        placeholder="LastName"
        name="lastName"
        value={state.lastName.value}
        onChange={onChangeHandler("lastName")}
        error={state.lastName.error}
        type="text"
      />
      <FormInput
        label="Age"
        placeholder="Age"
        name="age"
        value={state.age.value}
        onChange={onChangeHandler("age")}
        error={state.age.error}
        type="number"
        min={0}
      />
      <Button type="submit">Next</Button>
      <Button type="button" onClick={onBack}>
        Back
      </Button>
    </form>
  );
};
