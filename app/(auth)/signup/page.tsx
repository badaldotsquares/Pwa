"use client";
import { useFormik } from "formik";
import { useRouter } from "next/navigation";
import { fakeSignupAPI } from "../../utils/mockApi";
import { signupValidationSchema } from "../../validations/Schema";
import { cleanInput } from "../../utils/Helper";
import { useState } from "react";
import toast from "react-hot-toast";
import { SignupValues } from "@/types/module";


export default function SignupPage() {
  const router = useRouter();

  
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  const formik = useFormik<SignupValues>({
    initialValues: { name: "", email: "", password: "", confirmPassword: "" },
    validationSchema: signupValidationSchema,
    onSubmit: async (values: SignupValues) => {
      try {
        const res = await fakeSignupAPI(values);

        console.log("Signup API Response:", res);

        if (res.status === 201) {
          toast.success("Signup Successful!");
          setTimeout(() => {
            
            router.push("/");
          }, 3000);
        }
      } catch (err) {
        if (err instanceof Error) {
          alert("Signup Error: " + err.message);
        } else {
          alert("Unknown error occurred");
        }
      }
    },
  });

  return (
    <div className="max-w-md mx-auto bg-white p-6 rounded shadow">
      <h2 className="text-xl font-semibold mb-4">Sign Up</h2>

      <form onSubmit={formik.handleSubmit} className="space-y-3">

       
        <div>
          <label>Name<span className="text-red-600">*</span></label>
          <input
            name="name"
            className="w-full border p-2 rounded"
            value={formik.values.name}
            maxLength={20}
            onChange={(e) => {
              const formatted = cleanInput(e.target.value);
              formik.setFieldValue("name", formatted);
            }}
          />
          {formik.errors.name && (
            <p className="text-red-600 text-sm">{formik.errors.name}</p>
          )}
        </div>

        
        <div>
          <label>Email<span className="text-red-600">*</span></label>
          <input
            name="email"
            className="w-full border p-2 rounded"
            value={formik.values.email}
            onChange={formik.handleChange}
            maxLength={30}
            onKeyDown={(e) => {
              if (e.key === " ") e.preventDefault();
            }}
          />
          {formik.errors.email && (
            <p className="text-red-600 text-sm">{formik.errors.email}</p>
          )}
        </div>

        
        <div>
          <label>Password<span className="text-red-600">*</span></label>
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
          <label>Confirm Password<span className="text-red-600">*</span></label>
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
          className="w-full py-2 bg-sky-600 text-white rounded"
          style={{ cursor: "pointer" }}
        >
          Create Account
        </button>

        <a
          href="/"
          className="text-sky-600 hover:underline block text-center mt-2"
        >
          Already have an account? Login
        </a>
      </form>
    </div>
  );
}
