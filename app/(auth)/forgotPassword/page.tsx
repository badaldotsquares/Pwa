"use client";
import { useFormik } from "formik";
import * as Yup from "yup";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import { forgotValidationSchema } from "@/validations/Schema";


export default function ForgotPasswordPage() {
    const router = useRouter();
  const formik = useFormik({
    initialValues: {
      email: "",
    },
    validationSchema: forgotValidationSchema,
    onSubmit(values) {
      console.log(values);
      alert("Copy the resert link : http://localhost:3000/resetpassword?token=dummytoken");
      toast.success("Password reset link sent to " + values.email);
      setTimeout(()=>{
        router.push("/");
      },3000);
    },
  });

  return (
    <div className="max-w-md mx-auto bg-white p-6 rounded shadow mt-10">
      <h2 className="text-xl font-semibold mb-4 text-center">
        Forgot Password
      </h2>

      <form onSubmit={formik.handleSubmit} className="space-y-3">
        <div>
          <label>Email<span className="text-red-600">*</span></label>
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

        <button
          type="submit"
          className="w-full py-2 bg-sky-600 text-white rounded"
          style={{ cursor: "pointer" }}
        >
          Send Reset Link
        </button>

        <a
          href="/"
          className="text-sky-600 hover:underline block text-center mt-2"
        >
          Back to Login
        </a>
      </form>
    </div>
  );
}