import z from "zod";

export const formStepOneSchema = z.object({
  email: z
    .string({ required_error: "Email is required" })
    .nonempty("Email is required")
    .email("Invalid email format"),
  password: z
    .string({ required_error: "Password is required" })
    .nonempty("Password is required")
    .min(6, { message: "Password must be at least 6 characters" }),
});

export const formStepTwoSchema = z.object({
  firstName: z
    .string({ required_error: "First Name is required" })
    .min(1, { message: "First name is required" }),
  lastName: z
    .string({ required_error: "Last Name is required" })
    .min(1, { message: "Last name is required" }),
  age: z
    .number({ required_error: "Age is required" })
    .min(18, { message: "You must be at least 18 years old" }),
});
