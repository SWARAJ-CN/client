"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

const API_BASE = "/api";

interface FormData {
  email: string;
  password: string;
  rememberMe: boolean;
}

type FormErrors = Partial<Record<keyof FormData, string>>;


const validateLoginForm = (data: FormData): FormErrors => {
  const errors: FormErrors = {};

  
  const trimmedEmail = data.email.trim();
  const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

  if (!trimmedEmail) {
    errors.email = "Email address is required";
  } else if (trimmedEmail.length > 254) {
    errors.email = "Email address is too long";
  } else if (!emailRegex.test(trimmedEmail)) {
    errors.email = "Please enter a valid email address";
  }

  
  if (!data.password) {
    errors.password = "Password is required";
  } else if (data.password.length < 6) {
    errors.password = "Password must be at least 6 characters";
  } else if (data.password.length > 128) {
    errors.password = "Password is too long";
  }

  return errors;
};

const LoginForm = () => {
  const router = useRouter();

  const [formData, setFormData] = useState<FormData>({
    email: "",
    password: "",
    rememberMe: true,
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [submitError, setSubmitError] = useState<string>("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));

    if (errors[name as keyof FormData]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitError("");

   
    const validationErrors = validateLoginForm(formData);

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    try {
      setIsSubmitting(true);
      const response = await fetch(`${API_BASE}/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: formData.email.trim(),
          password: formData.password,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Login failed");
      }

      localStorage.setItem("token", "true");
      if (data.user?.id) {
        localStorage.setItem("userId", data.user.id);
      }

      router.push("/dashboard");
    } catch (error) {
      setSubmitError(error instanceof Error ? error.message : "Login failed");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="w-full max-w-[353px] h-[445px] mx-auto flex flex-col">
      <h1 className="text-[32px] font-extrabold text-[#4FD1C5] mb-[8.5px]">
        Welcome Back
      </h1>
      <p className="text-[14px] text-[#A0AEC0] font-medium mb-8">
        Enter your email and password to sign in
      </p>

      <form onSubmit={handleSubmit} className="space-y-[5.5px]" noValidate>
        <div className="w-full min-h-[75px]">
          <label className="block text-xs font-bold text-slate-700 mb-2">
            Email
          </label>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="Your email address"
            className="w-full px-4 h-[50px] text-xs rounded-2xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-teal-400 text-slate-800 placeholder-slate-300 transition"
          />
          {errors.email && (
            <span className="text-[10px] text-red-500 font-medium pl-1">
              {errors.email}
            </span>
          )}
        </div>

        <div className="w-full min-h-[75px]">
          <label className="block text-xs font-bold text-slate-700 mb-2">
            Password
          </label>
          <input
            type="password"
            name="password"
            value={formData.password}
            onChange={handleChange}
            placeholder="Your password"
            className="w-full px-4 h-[50px] text-xs rounded-2xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-teal-400 text-slate-800 placeholder-slate-300 transition"
          />
          {errors.password && (
            <span className="text-[10px] text-red-500 font-medium pl-1">
              {errors.password}
            </span>
          )}
        </div>

        <div className="flex items-center gap-3 pt-2">
          <label className="relative inline-flex items-center cursor-pointer">
            <input
              type="checkbox"
              name="rememberMe"
              className="sr-only"
              checked={formData.rememberMe}
              onChange={handleChange}
            />
            <div
              className={`w-9 h-5 rounded-full transition-colors duration-200 relative ${
                formData.rememberMe ? "bg-[#4FD1C5]" : "bg-slate-200"
              }`}
            >
              <div
                className={`absolute top-[2px] left-[2px] bg-white border border-slate-300 rounded-full h-4 w-4 transition-transform duration-200 ${
                  formData.rememberMe ? "translate-x-4" : "translate-x-0"
                }`}
              />
            </div>
          </label>
          <span className="text-xs font-bold text-slate-700">Remember me</span>
        </div>

        {submitError && (
          <p className="text-[10px] text-red-500 font-medium pl-1">{submitError}</p>
        )}

        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full bg-[#4FD1C5] hover:bg-[#3de8d7] cursor-pointer text-white font-bold text-xs uppercase tracking-wider py-3.5 rounded-2xl shadow-md transition-all active:scale-[0.98] mt-4 disabled:opacity-70"
        >
          {isSubmitting ? "Signing in..." : "SIGN IN"}
        </button>
      </form>

      <p className="text-[14px] text-slate-400 font-medium text-center mt-6">
        Don&apos;t have an account?{" "}
        <Link href="/register" className="text-[#4FD1C5] font-bold hover:underline">
          Sign up
        </Link>
      </p>
    </div>
  );
};

export default LoginForm;