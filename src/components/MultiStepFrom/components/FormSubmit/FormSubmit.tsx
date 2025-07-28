import { Button } from "@/components/ui/Button/Button";
import { useFetchApi } from "@/hooks/useFetchApi/useFetchApi.hook";
import { HttpRequestMethod, type HttpRequest } from "@/types/fetchApi.type";
import type { MultipleFormState } from "@/types/MultiStepForm.type";
import { useMemo, type FC, type FormEvent } from "react";

type FormSubmitProps = {
  formData: MultipleFormState;
  onSubmit: () => void;
  onBack: () => void;
};

export const FormSubmit: FC<FormSubmitProps> = ({
  formData,
  onBack,
  onSubmit,
}) => {
  const { email, password, firstName, lastName, age } = formData;
  const request = useMemo<HttpRequest<MultipleFormState>>(
    () => ({
      path: "register",
      method: HttpRequestMethod.POST,
      body: { email, password, firstName, lastName, age },
    }),
    [email, password, firstName, lastName, age]
  );
  const { error, isLoading, isError, isSuccess, refetch } = useFetchApi({
    request,
    options: {
      autoFetch: false,
      onSuccess: onSubmit,
      onError: () => alert("error"),
    },
  });

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    refetch();
    //redirect logic
  };

  return (
    <div>
      <div>{isError && `Error : ${error}`}</div>
      <div>{isSuccess && "Submited"}</div>
      <div>{isLoading && "Loading"}</div>
      <div>
        <form onSubmit={handleSubmit}>
          <div>{`Email: ${email}`}</div>
          <div>{`FirstName: ${firstName}`}</div>
          <div>{`LastName: ${lastName}`}</div>
          <div>{`Age: ${age}`}</div>
          <div>
            <Button type="submit" disabled={isLoading}>
              Submit
            </Button>
            <Button type="button" onClick={onBack}>
              Back
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
};
