"use client";

import { useState } from "react";
import { useFormik } from "formik";
import { useRouter, useSearchParams } from "next/navigation";
import { resetValidationSchema1 } from "../validations/Schema";
import toast from "react-hot-toast";
import { ResetValues } from "@/types/module";


const resetValidationSchema = resetValidationSchema1;

export default function ResetPasswordPage() {
  const router = useRouter();
  const params = useSearchParams();

  
  const token = params.get("token");

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  const formik = useFormik<ResetValues>({
    initialValues: { password: "", confirmPassword: "" },
    validationSchema: resetValidationSchema,
    onSubmit: async (values) => {
      try {
        if (!token) {
          toast.error("Invalid or missing token!");
          return;
        }

        console.log("Reset Request:", values, "Token:", token);

        
        await new Promise((resolve) => setTimeout(resolve, 1000));

        toast.success("Password Reset Successfully!");
        setTimeout(() => {
          router.push("/");
          
        }, 3000);
      } catch (err) {
        toast.error("Failed to reset password");
      }
    },
  });

  return (
    <div className="max-w-md mx-auto bg-white p-6 rounded shadow">
      <h2 className="text-xl font-semibold mb-4">Reset Password</h2>

      {!token ? (
        <p className="text-red-600">Invalid or missing token!</p>
      ) : (
        <p className="text-sm mb-2 text-gray-600">
          Resetting password for token:{" "}
          <span className="text-gray-900 font-medium">{token}</span>
        </p>
      )}

      <form onSubmit={formik.handleSubmit} className="space-y-3">

        
        <div>
          <label>
            New Password <span className="text-red-600">*</span>
          </label>

          <div className="relative">
            <input
              type={showPassword ? "text" : "password"}
              name="password"
              className="w-full border p-2 rounded pr-10"
              value={formik.values.password}
              onChange={formik.handleChange}
              maxLength={20}
              onKeyDown={(e) => {
                if (e.key === " ") e.preventDefault();
              }}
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

        
        <div>
          <label>
            Confirm Password <span className="text-red-600">*</span>
          </label>

          <div className="relative">
            <input
              type={showConfirm ? "text" : "password"}
              name="confirmPassword"
              className="w-full border p-2 rounded pr-10"
              value={formik.values.confirmPassword}
              onChange={formik.handleChange}
              maxLength={20}
              onKeyDown={(e) => {
                if (e.key === " ") e.preventDefault();
              }}
            />

            <span
              onClick={() => setShowConfirm(!showConfirm)}
              className="absolute right-3 top-1/2 -translate-y-1/2 cursor-pointer text-sm text-sky-600"
            >
              {showConfirm ? "Hide" : "Show"}
            </span>
          </div>

          {formik.errors.confirmPassword && (
            <p className="text-red-600 text-sm">
              {formik.errors.confirmPassword}
            </p>
          )}
        </div>

        <button
          type="submit"
          className="w-full py-2 bg-sky-600 text-white rounded cursor-pointer"
        >
          Reset Password
        </button>
      </form>
    </div>
  );
}
