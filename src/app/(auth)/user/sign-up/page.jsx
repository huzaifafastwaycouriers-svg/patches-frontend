"use client";

import { Formik, Form, ErrorMessage, useFormik } from "formik";
import * as Yup from "yup";
import PhoneInput from "react-phone-input-2";
import { FcGoogle } from "react-icons/fc";
import { FaBasketballBall } from "react-icons/fa";
import Image from "next/image";
import { CustomInput } from "../../../../shared/components/CustomInput";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { api } from "@/src/lib/api";
import toast from "react-hot-toast";

const validationSchema = Yup.object({
  firstName: Yup.string()
    .min(2, "Too Short")
    .required("First name is required"),

  lastName: Yup.string().min(2, "Too Short").required("Last name is required"),

  email: Yup.string().email("Invalid email").required("Email is required"),

  password: Yup.string()
    .min(6, "Password must be at least 6 characters")
    .required("Password is required"),

  confirmPassword: Yup.string()
    .oneOf([Yup.ref("password"), null], "Passwords must match")
    .required("Please confirm your password"),

  phoneNumber: Yup.string().required("Phone number is required"),
});

export default function page() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [generalError, setGeneralError] = useState("");
  const formik = useFormik({
    initialValues: {
      firstName: "",
      lastName: "",
      email: "",
      password: "",
      confirmPassword: "",
      phoneNumber: "",
    },
    validationSchema: validationSchema,
    onSubmit: async (values) => {
      setLoading(true);
      setGeneralError("");
      try {
        const response = await api.post("/api/v1/auth/user/sign-up", {
          email: values.email,
          password: values.password,
          firstName: values.firstName,
          lastName: values.lastName,
          phoneNumber: values.phoneNumber,
        });

        if (response.data) {
          toast.success("Account created successfully! Please log in.", {
            position: "top-right",
            autoClose: 3000,
          });

          setTimeout(() => {
            router.push("/user/login");
          }, 3000);
        } else {
          // Handle API error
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
      {/* LEFT */}

      <div className="flex flex-col justify-center items-center px-6 py-12">
        <div className="w-full max-w-md">
          <div className="text-center mb-8">
            <div className="w-16 h-16 rounded-full bg-pink-100 flex items-center justify-center mx-auto mb-5">
              <FaBasketballBall className="text-pink-500 text-3xl" />
            </div>

            <h1 className="text-3xl font-bold">Welcome to patches</h1>

            <p className="text-gray-500 mt-3">
              Create your account and discover world-class services.
            </p>
          </div>

          {/* <button className="w-full border rounded-full h-12 flex items-center justify-center gap-3 hover:bg-gray-50 transition">
            <FcGoogle className="text-2xl" />
            Continue with Google
          </button>

          <div className="flex items-center gap-4 my-7">
            <div className="flex-1 border-b"></div>
            <span className="text-gray-400">or</span>
            <div className="flex-1 border-b"></div>
          </div> */}

          {generalError && (
            <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-md">
              <p className="text-red-600 text-sm font-medium">{generalError}</p>
            </div>
          )}
          <form
            onSubmit={formik.handleSubmit}
            className="space-y-5"
          >
            <div className="grid grid-cols-2 gap-4">
              <div>
                <CustomInput
                  name="firstName"
                  placeholder="First Name"
                  value={formik.values.firstName}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  error={
                    formik.touched.firstName && formik.errors.firstName
                      ? formik.errors.firstName
                      : ""
                  }
                />
              </div>

              <div>
                <CustomInput
                  name="lastName"
                  placeholder="Last Name"
                  value={formik.values.lastName}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  error={
                    formik.touched.lastName && formik.errors.lastName
                      ? formik.errors.lastName
                      : ""
                  }
                />
              </div>
            </div>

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

            <div>
              <CustomInput
                name="confirmPassword"
                type="password"
                placeholder="Confirm Password"
                value={formik.values.confirmPassword}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                error={
                  formik.touched.confirmPassword &&
                  formik.errors.confirmPassword
                    ? formik.errors.confirmPassword
                    : ""
                }
              />
            </div>

            <div>
              <PhoneInput
                country={"us"}
                value={formik.values.phoneNumber}
                onChange={(phone) => formik.setFieldValue("phoneNumber", phone)}
                inputStyle={{
                  width: "100%",
                  height: "48px",
                  borderRadius: "8px",
                }}
                buttonStyle={{
                  borderRadius: "8px 0 0 8px",
                }}
              />
            </div>

            <button
              type="submit"
              className="w-full h-12 rounded-full bg-[#0d0b27] text-white font-semibold hover:opacity-90"
            >
              Continue
            </button>

            <p className="text-center text-xs text-gray-500 leading-6">
              By continuing, you agree to our{" "}
              <span className="underline cursor-pointer">Terms</span> and{" "}
              <span className="underline cursor-pointer">Privacy Policy</span>
            </p>

            <p className="text-center text-sm text-gray-500">
              Already have an account?{" "}
              <span
                onClick={() => router.push("/user/login")}
                className="font-semibold underline cursor-pointer"
              >
                Sign in
              </span>
            </p>
          </form>
        </div>
      </div>

      {/* RIGHT */}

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
