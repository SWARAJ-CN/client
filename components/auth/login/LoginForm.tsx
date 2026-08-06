"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { z } from "zod";


const loginSchema = z.object({
  email: z.string().email("Please enter a valid email address"),
  password: z.string().min(6, "Password must be at least 6 characters"),
  rememberMe: z.boolean(),
});

type FormData = z.infer<typeof loginSchema>;
type FormErrors = Partial<Record<keyof FormData, string>>;

const LoginForm = () => {
  const router = useRouter();

 
  const [formData, setFormData] = useState<FormData>({
    email: "",
    password: "",
    rememberMe: true,
  });

  const [errors, setErrors] = useState<FormErrors>({});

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

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

   
    const result = loginSchema.safeParse(formData);

    if (!result.success) {
      const formattedErrors: FormErrors = {};
      result.error.issues.forEach((issue) => {
        const field = issue.path[0] as keyof FormData;
        if (!formattedErrors[field]) {
          formattedErrors[field] = issue.message;
        }
      });
      setErrors(formattedErrors);
      return;
    }

  
    console.log("Validated Login Data:", result.data);
    router.push("/dashboard");
  };

  return (
    <div className="w-full max-w-[353px] h-[445px] mx-auto flex flex-col">
      <h1 className="text-[32px] font-extrabold text-[#4FD1C5] mb-[8.5px]">
        Welcome Back
      </h1>
      <p className="text-[14px] text-[#A0AEC0] font-medium mb-8">
        Enter your email and password to sign in
      </p>

      <form onSubmit={handleSubmit} className="space-y-[5.5px]">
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

        <button
          type="submit"
          className="w-full bg-[#4FD1C5] hover:bg-[#3de8d7] cursor-pointer text-white font-bold text-xs uppercase tracking-wider py-3.5 rounded-2xl shadow-md transition-all active:scale-[0.98] mt-4"
        >
          SIGN IN
        </button>
      </form>

      <p className="text-[14px] text-slate-400 font-medium text-center mt-6">
        Don&apos;t have an account?{" "}
        <Link href="/auth/register" className="text-[#4FD1C5] font-bold hover:underline">
          Sign up
        </Link>
      </p>
    </div>
  );
};

export default LoginForm;