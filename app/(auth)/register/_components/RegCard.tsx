"use client";

import React, { useState } from "react";
import Link from "next/link";
import { FaFacebook, FaApple, FaGoogle } from "react-icons/fa";
import { useRouter } from "next/navigation";

const API_BASE = "/api";

interface FormData {
  name: string;
  email: string;
  password: string;
  rememberMe: boolean;
}

type FormErrors = Partial<Record<keyof FormData, string>>;


const validateRegisterForm = (data: FormData): FormErrors => {
  const errors: FormErrors = {};

  
  const trimmedName = data.name.trim();
  if (!trimmedName) {
    errors.name = "Name is required";
  } else if (trimmedName.length < 2) {
    errors.name = "Name must be at least 2 characters";
  } else if (trimmedName.length > 100) {
    errors.name = "Name must not exceed 100 characters";
  }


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

const RegCard = () => {
  const router = useRouter();

  const [formData, setFormData] = useState<FormData>({
    name: "",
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

    const validationErrors = validateRegisterForm(formData);

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    try {
      setIsSubmitting(true);
      const response = await fetch(`${API_BASE}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: formData.name.trim(),
          email: formData.email.trim(),
          password: formData.password,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Registration failed");
      }

      if (data.user?.id) {
        localStorage.setItem("userId", data.user.id);
      }

      router.push("/login");
    } catch (error) {
      setSubmitError(error instanceof Error ? error.message : "Registration failed");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="w-full max-w-[452.5px] min-h-[713.5px] bg-white rounded-[15px] shadow-2xl p-8 border border-slate-100 flex flex-col items-center justify-between z-20">
      <div className="w-[255px] h-[167.5px] flex flex-col items-center justify-between">
        <h2 className="text-sm font-bold text-slate-800 tracking-tight">
          Register with
        </h2>

        <div className="flex items-center justify-between w-full">
          <button
            type="button"
            className="cursor-pointer w-[75px] h-[75px] rounded-[15px] border border-slate-200 flex items-center justify-center text-slate-800 hover:bg-slate-50 transition-all active:scale-95 shadow-sm"
          >
            <FaFacebook className="w-6 h-6 text-slate-800" />
          </button>

          <button
            type="button"
            className="cursor-pointer w-[75px] h-[75px] rounded-[15px] border border-slate-200 flex items-center justify-center text-slate-800 hover:bg-slate-50 transition-all active:scale-95 shadow-sm"
          >
            <FaApple className="w-6 h-6 text-slate-800" />
          </button>

          <button
            type="button"
            className="cursor-pointer w-[75px] h-[75px] rounded-[15px] border border-slate-200 flex items-center justify-center text-slate-800 hover:bg-slate-50 transition-all active:scale-95 shadow-sm"
          >
            <FaGoogle className="w-6 h-6 text-slate-800" />
          </button>
        </div>

        <span className="text-[12px] text-slate-400 font-bold uppercase tracking-wider">
          or
        </span>
      </div>

      <form className="w-full space-y-[24px]" onSubmit={handleSubmit} noValidate>
        <div className="w-full h-[75px]">
          <label className="block text-[14px] font-semibold text-slate-700 mb-1.5">
            Name
          </label>
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="Your full name"
            className="w-full h-[50px] px-5 text-xs rounded-2xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-teal-400 text-slate-800 placeholder-slate-300 transition"
          />
          {errors.name && (
            <span className="text-[10px] text-red-500 font-medium pl-1">
              {errors.name}
            </span>
          )}
        </div>

        <div className="w-full h-[75px]">
          <label className="block text-[14px] font-semibold text-slate-700 mb-1.5">
            Email
          </label>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="Your email address"
            className="w-full h-[50px] px-5 text-xs rounded-2xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-teal-400 text-slate-800 placeholder-slate-300 transition"
          />
          {errors.email && (
            <span className="text-[10px] text-red-500 font-medium pl-1">
              {errors.email}
            </span>
          )}
        </div>

        <div className="w-full h-[75px]">
          <label className="block text-[14px] font-semibold text-slate-700 mb-1.5">
            Password
          </label>
          <input
            type="password"
            name="password"
            value={formData.password}
            onChange={handleChange}
            placeholder="Your password"
            className="w-full h-[50px] px-5 text-xs rounded-2xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-teal-400 text-slate-800 placeholder-slate-300 transition"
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
          <span className="text-xs font-medium text-slate-700">Remember me</span>
        </div>

        {submitError && (
          <p className="text-[10px] text-red-500 font-medium pl-1">{submitError}</p>
        )}

        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full h-[45px] bg-[#4FD1C5] cursor-pointer text-white font-bold text-[10px] tracking-wider uppercase rounded-xl shadow-md transition-all active:scale-[0.98] mt-3 disabled:opacity-70"
        >
          {isSubmitting ? "Creating account..." : "SIGN UP"}
        </button>
      </form>

      <p className="text-xs text-slate-400 font-medium mt-4">
        Already have an account?{" "}
        <Link href="/login" className="text-[#31d0aa] font-bold hover:underline ml-1">
          Sign in
        </Link>
      </p>
    </div>
  );
};

export default RegCard;