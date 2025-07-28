import { useCallback, useMemo, useState } from "react";
import { FormStepOne } from "./components/FormStepOne/FormStepOne";
import { FormStepTwo } from "./components/FormStepTwo/FormStepTwo";
import { FormSubmit } from "./components/FormSubmit/FormSubmit";
import {
  FormStep,
  type FormStepOneHandlerProps,
  type FormStepTwoHandlerProps,
  type MultipleFormState,
} from "@/types/MultiStepForm.type";

const defaultState: MultipleFormState = {
  email: "",
  password: "",
  firstName: "",
  lastName: "",
  age: 0,
};

export const MultiStepForm = () => {
  const [formStep, setFormStep] = useState<FormStep>(FormStep.STEP_ONE);
  const [formData, setFormData] = useState(defaultState);

  const nextHandlerStepOne = useCallback(
    ({ email, password }: FormStepOneHandlerProps) => {
      setFormData((prev) => ({ ...prev, email, password }));
      setFormStep(FormStep.STEP_TWO);
    },
    []
  );

  const nextHandlerStepTwo = useCallback(
    ({ firstName, lastName, age }: FormStepTwoHandlerProps) => {
      setFormData((prev) => ({ ...prev, firstName, lastName, age }));
      setFormStep(FormStep.STEP_SUBMIT);
    },
    []
  );

  const submitHandlerStepSubmit = useCallback(() => {
    setFormData(defaultState);
  }, []);

  const backHandler = useCallback(() => {
    switch (formStep) {
      case FormStep.STEP_TWO:
        return setFormStep(FormStep.STEP_ONE);
      case FormStep.STEP_SUBMIT:
        return setFormStep(FormStep.STEP_TWO);
      default:
        return;
    }
  }, [formStep]);

  const formSteps = useMemo(
    () => ({
      [FormStep.STEP_ONE]: (
        <FormStepOne formData={formData} onNext={nextHandlerStepOne} />
      ),
      [FormStep.STEP_TWO]: (
        <FormStepTwo
          formData={formData}
          onNext={nextHandlerStepTwo}
          onBack={backHandler}
        />
      ),
      [FormStep.STEP_SUBMIT]: (
        <FormSubmit
          formData={formData}
          onSubmit={submitHandlerStepSubmit}
          onBack={backHandler}
        />
      ),
    }),
    [nextHandlerStepOne, nextHandlerStepTwo, backHandler, formData]
  );

  return <div>{formSteps[formStep]}</div>;
};
