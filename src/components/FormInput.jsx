import React from "react";
import { useFormContext } from "react-hook-form";

const FormInput = ({ label, name, type = "text", placeholder }) => {
  const {
    register,
    trigger,
    formState: { errors },
  } = useFormContext();
  const error = errors[name];

  return (
    <div className="flex flex-col gap-1 mb-5 text-left w-full">
      <label
        className={`text-sm font-semibold transition-colors ${error ? "text-red-400" : "text-gray-400"}`}
      >
        {label}
      </label>
      <input
        {...register(name)}
        type={type}
        placeholder={placeholder}
        onFocus={() => trigger(name)}
        className={`bg-[#2d3748] border outline-none p-3 rounded-md text-white transition-all shadow-inner 
          ${error ? "border-red-500" : "border-transparent focus:border-indigo-500"}`}
      />
      <div className="min-h-[20px] mt-1">
        {error && (
          <p className="text-red-500 text-[12px] font-bold animate-in fade-in slide-in-from-top-1">
            {error.message}
          </p>
        )}
      </div>
    </div>
  );
};

export default FormInput;
