"use client";

import React from "react";

type InputFieldProps = {
  label: string;
  name: string;
  value: string;
  type?: string;
  placeholder?: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  className?: string;
};

export default function InputField({
  label,
  name,
  value,
  type = "text",
  placeholder,
  onChange,
  className = "",
}: InputFieldProps) {
  return (
    <div className={`flex flex-col gap-1.5 w-full ${className}`}>
      <label
        htmlFor={name}
        className="text-sm font-medium text-slate-700 dark:text-slate-200"
      >
        {label}
      </label>

      <input
        id={name}
        name={name}
        type={type}
        value={value}
        placeholder={placeholder}
        onChange={onChange}
        className="w-full rounded-lg border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-800 placeholder:text-slate-400 focus:border-[#4FD1C5] focus:outline-none focus:ring-2 focus:ring-[#4FD1C5]/20 transition-all duration-200 disabled:opacity-50"
      />
    </div>
  );
}