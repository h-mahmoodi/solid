import type { ChangeEvent, ComponentProps, FC } from "react";

type FormInputProps = {
  label?: string;
  name: string;
  placeHolder?: string;
  value: string;
  error?: string;
  onChange: (e: ChangeEvent<HTMLInputElement>) => void;
} & ComponentProps<"input">;
export const FormInput: FC<FormInputProps> = (props) => {
  const {
    label,
    name,
    placeHolder = "",
    value,
    onChange,
    error,
    ...rest
  } = props;
  return (
    <div>
      {error && <div>{error}</div>}
      {label && <label htmlFor={name}>{label}</label>}
      <input
        name={name}
        placeholder={placeHolder}
        value={value}
        onChange={onChange}
        {...rest}
      />
    </div>
  );
};
