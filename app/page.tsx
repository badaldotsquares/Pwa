"use client";
import { useFormik } from "formik";
import * as Yup from "yup";
import { useRouter } from "next/navigation";
import { fakeLoginAPI } from "./utils/mockApi";
import Cookies from "js-cookie";
import { useState } from "react";
import toast from "react-hot-toast";
import { LoginValues } from "@/types/module";



export default function LoginPage() {
  const router = useRouter();

  const [showPassword, setShowPassword] = useState(false);

  const formik = useFormik<LoginValues>({
    initialValues: { email: "", password: "" },
    validationSchema: Yup.object({
      email: Yup.string()
        .required("Please Enter Email")
        .email("Please Enter Valid Email"),
      password: Yup.string().required("Please Enter Password"),
    }),
    onSubmit: async (values) => {
      try {
        const res = await fakeLoginAPI(values);

        console.log("API Response:", res);

        if (res.status === 200) {
          Cookies.set("token", res.data.token, {
            expires: 7,
            path: "/",
          });

          alert("Success: " + res.data.message);

          router.push("/overview");
        }
      } catch (err) {
        if (err instanceof Error) {
          console.log("API Error:", err.message);
          alert("API Error: " + err.message);
        } else {
          toast.error((err as any)?.data?.message);
        }
      }
    },
  });

  return (
    <div className="max-w-md mx-auto bg-white p-6 rounded shadow">
      <h2 className="text-xl font-semibold mb-4">Login</h2>
      <form onSubmit={formik.handleSubmit} className="space-y-3">
        <div>
          <label>
            Email<span className="text-red-600">*</span>
          </label>
          <input
            name="email"
            className="w-full border p-2 rounded"
            value={formik.values.email}
            onChange={formik.handleChange}
            maxLength={30}
            onKeyDown={(e) => {
              if (e.key === " ") {
                e.preventDefault();
              }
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

            {/* Toggle Button */}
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
          style={{ cursor: "pointer" }}
        >
          forgot password?
        </a>

        <button
          type="submit"
          className="w-full py-2 bg-sky-600 text-white rounded"
          style={{cursor:"pointer"}}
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
