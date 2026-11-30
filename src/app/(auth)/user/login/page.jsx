"use client";

import { useFormik } from "formik";
import * as Yup from "yup";
import { FaBasketballBall } from "react-icons/fa";
import Image from "next/image";
import { CustomInput } from "../../../../shared/components/CustomInput";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { api } from "@/src/lib/api";
import { saveAuth } from "@/src/lib/auth";

const validationSchema = Yup.object({
  email: Yup.string().email("Invalid email").required("Email is required"),
  password: Yup.string()
    .min(6, "Password must be at least 6 characters")
    .required("Password is required"),
});

export default function page() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [generalError, setGeneralError] = useState("");

  const formik = useFormik({
    initialValues: {
      email: "",
      password: "",
    },
    validationSchema,
    onSubmit: async (values) => {
      setLoading(true);
      setGeneralError("");

      try {
        const response = await api.post("/api/v1/auth/user/login", {
          email: values.email,
          password: values.password,
        });

        if (response.data) {
          const { accessToken, user } = response.data;
          saveAuth(accessToken, user);
          router.push("/dashboard/home");
        } else {
          const errorMessage =
            response.error ||
            response.message ||
            "Login failed. Please try again.";
          setGeneralError(errorMessage);
        }
      } catch (error) {
        const errorMessage =
          error instanceof Error
            ? error.message
            : "An unexpected error occurred. Please try again.";
        setGeneralError(errorMessage);
      } finally {
        setLoading(false);
      }
    },
  });

  return (
    <div className="min-h-screen bg-white grid lg:grid-cols-2">
      <div className="flex flex-col justify-center items-center px-6 py-12">
        <div className="w-full max-w-md">
          <div className="text-center mb-8">
            <div className="w-16 h-16 rounded-full bg-pink-100 flex items-center justify-center mx-auto mb-5">
              <FaBasketballBall className="text-pink-500 text-3xl" />
            </div>

            <h1 className="text-3xl font-bold">Welcome to patches</h1>

            <p className="text-gray-500 mt-3">
              Sign in to your account and continue your journey.
            </p>
          </div>

          {generalError && (
            <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-md">
              <p className="text-red-600 text-sm font-medium">{generalError}</p>
            </div>
          )}

          <form
            onSubmit={formik.handleSubmit}
            className="space-y-5"
          >
            <div>
              <CustomInput
                name="email"
                placeholder="Email Address"
                value={formik.values.email}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                error={
                  formik.touched.email && formik.errors.email
                    ? formik.errors.email
                    : ""
                }
              />
            </div>

            <div>
              <CustomInput
                name="password"
                type="password"
                placeholder="Password"
                value={formik.values.password}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                error={
                  formik.touched.password && formik.errors.password
                    ? formik.errors.password
                    : ""
                }
              />
            </div>

            <button
              type="submit"
              className="w-full h-12 rounded-full bg-[#0d0b27] text-white font-semibold hover:opacity-90"
            >
              {loading ? "Signing in..." : "Continue"}
            </button>

            <p className="text-center text-xs text-gray-500 leading-6">
              By continuing, you agree to our{" "}
              <span className="underline cursor-pointer">Terms</span> and{" "}
              <span className="underline cursor-pointer">Privacy Policy</span>
            </p>

            <p className="text-center text-sm text-gray-500">
              Don&apos;t have an account?{" "}
              <span
                onClick={() => router.push("/user/sign-up")}
                className="font-semibold underline cursor-pointer"
              >
                Sign up
              </span>
            </p>
          </form>
        </div>
      </div>

      <div className="hidden lg:block relative overflow-y-hidden">
        <Image
          src="/images/patches_3.jpg"
          alt="Signup"
          fill
          className="object-cover"
          priority
        />
      </div>
    </div>
  );
}
