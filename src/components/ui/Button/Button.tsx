import type { ComponentProps, FC } from "react";

type ButtonProps = ComponentProps<"button">;

export const Button: FC<ButtonProps> = ({ children, onClick, ...rest }) => {
  return (
    <div>
      <button onClick={onClick} {...rest}>
        {children}
      </button>
    </div>
  );
};
