"use client";
import { useFormik } from "formik";
import { useRouter } from "next/navigation";
import { loginValidationSchema } from "../../validations/Schema";
import { useState } from "react";
import { LoginValues } from "@/types/module";

export default function LoginPage() {
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);

  const formik = useFormik<LoginValues>({
    initialValues: { email: "", password: "" },
    validationSchema: loginValidationSchema,
    onSubmit(values) {
      console.log(values);
      router.push("/");
    },
  });


  return (
    <div className="max-w-md mx-auto bg-white p-6 rounded shadow">
      <h2 className="text-xl font-semibold mb-4">Login</h2>

      <form onSubmit={formik.handleSubmit} className="space-y-3">

        <div>
          <label>Email</label>
          <input
            name="email"
            className="w-full border p-2 rounded"
            value={formik.values.email}
            onChange={formik.handleChange}
          />
          {formik.errors.email && (
            <p className="text-red-600 text-sm">{formik.errors.email}</p>
          )}
        </div>

        <div>
          <label>Password</label>

          <div className="relative">
            <input
              type={showPassword ? "text" : "password"}
              name="password"
              className="w-full border p-2 rounded pr-10"
              value={formik.values.password}
              onChange={formik.handleChange}
            />

            <span
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3 top-1/2 -translate-y-1/2 cursor-pointer text-sm text-sky-600"
            >
              {showPassword ? "Hide" : "Show"}
            </span>
          </div>

          {formik.errors.password && (
            <p className="text-red-600 text-sm">{formik.errors.password}</p>
          )}
        </div>

        <a
          href="/forgotPassword"
          className="text-sky-600 hover:underline block text-center mt-2"
        >
          forgot password?
        </a>

        <button
          type="submit"
          className="w-full py-2 bg-sky-600 text-white rounded"
        >
          Login
        </button>

        <a
          href="/signup"
          className="text-sky-600 hover:underline block text-center mt-2"
        >
          Create an account
        </a>
      </form>
    </div>
  );
}
