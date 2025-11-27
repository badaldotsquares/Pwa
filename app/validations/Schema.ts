import * as Yup from "yup";

export const signupValidationSchema = Yup.object({
  name: Yup.string()
    .required("Please enter your name")
    .min(3, "Name must be at least 3 characters"),

  email: Yup.string()
    .email("Please enter valid email")
    .required("Email is required"),

  password: Yup.string()
  .required("Password is required")

    .min(6, "Minimum 6 characters required")
    .matches(/[A-Z]/, "Must contain at least one uppercase letter")
    .matches(/[a-z]/, "Must contain at least one lowercase letter")
    .matches(/[0-9]/, "Must contain at least one number")
    .matches(/[@$!%*?&]/, "Must contain at least one special character")
    .max(20, "Max 20 characters allowed")
    .matches(/^\S*$/, "Spaces are not allowed"),

  confirmPassword: Yup.string()
    .required("Confirm your password")
    .oneOf([Yup.ref("password")], "Passwords must match"),
});


export const loginValidationSchema = Yup.object({
  email: Yup.string()
    .email("Please enter valid email")
    .required("Email is required"),

  password: Yup.string()
    .required("Password is required")
    .min(6, "Password must be at least 6 characters")
    .matches(/^\S*$/, "Spaces are not allowed"),
});


export const resetValidationSchema1 = Yup.object({
  password: Yup.string()
    .required("Password is required")
    .min(6, "Minimum 6 characters required")
    .matches(/[A-Z]/, "Must contain at least one uppercase letter")
    .matches(/[a-z]/, "Must contain at least one lowercase letter")
    .matches(/[0-9]/, "Must contain at least one number")
    .matches(/[@$!%*?&]/, "Must contain at least one special character")
    .max(20, "Max 20 characters allowed"),

  confirmPassword: Yup.string()
    .required("Confirm password is required")
    .oneOf([Yup.ref("password")], "Passwords must match"),
});



export const forgotValidationSchema = Yup.object({
  email: Yup.string()
    .email("Please enter valid email")
    .required("Email is required"),
});