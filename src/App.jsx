import React, { useState, useEffect } from "react";
import { useForm, FormProvider } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ChevronRight, ChevronLeft, Loader2 } from "lucide-react";
import * as z from "zod";

import { step1Schema, step2Schema } from "./schemas/formSchema";
import Step1 from "./steps/Step1";
import Step2 from "./steps/Step2";
import Step3 from "./steps/Step3";
import Step4 from "./steps/Step4";
import Step5 from "./steps/Step5";

export default function App() {
  const [step, setStep] = useState(() => {
    const savedStep = localStorage.getItem("wizard-step");
    return savedStep ? parseInt(savedStep) : 1;
  });

  const [isLoading, setIsLoading] = useState(false);

  const [savedData] = useState(() => {
    const data = localStorage.getItem("wizard-data");
    return data
      ? JSON.parse(data)
      : { firstName: "", lastName: "", age: "", email: "", username: "" };
  });

  const methods = useForm({
    mode: "onChange",

    resolver: zodResolver(
      step === 1 ? step1Schema : step === 2 ? step2Schema : z.object({}),
    ),
    defaultValues: savedData,
  });

  const { trigger, watch, setError } = methods;
  const allValues = watch();

  useEffect(() => {
    localStorage.setItem("wizard-data", JSON.stringify(allValues));
    localStorage.setItem("wizard-step", step.toString());
  }, [allValues, step]);

  const handleNext = async () => {
    let isValid = true;

    if (step === 1)
      isValid = await trigger(["firstName", "lastName", "age", "email"]);
    if (step === 2) {
      isValid = await trigger(["username"]);
      if (isValid) {
        const fName = watch("firstName").toLowerCase();
        const uName = watch("username").toLowerCase();
        if (!uName.includes(fName)) {
          setError("username", {
            message: `Tên đăng nhập phải chứa tên (${watch("firstName")})`,
          });
          isValid = false;
        }
      }
    }

    if (isValid) {
      if (step === 4) {
        setIsLoading(true);
        await new Promise((res) => setTimeout(res, 2000));
        setIsLoading(false);
      }
      setStep((s) => s + 1);
    }
  };

  return (
    <div className="min-h-screen bg-[#111827] text-white flex flex-col items-center p-6 sm:p-12 font-sans">
      <div className="w-full max-w-3xl flex justify-between items-center mb-8">
        <h1 className="text-2xl font-bold italic text-indigo-400 uppercase tracking-tighter">
          rhf-wizard
        </h1>
        <div className="text-sm font-medium text-slate-400 uppercase tracking-widest">
          Bước {step} / 5
        </div>
      </div>

      <div className="w-full max-w-3xl h-1.5 bg-gray-800 mb-20 rounded-full overflow-hidden">
        <div
          className="h-full bg-emerald-400 transition-all duration-700 ease-out"
          style={{ width: `${(step / 5) * 100}%` }}
        />
      </div>

      <div className="w-full max-w-3xl flex-1">
        <FormProvider {...methods}>
          <form onSubmit={(e) => e.preventDefault()}>
            {step === 1 && <Step1 />}
            {step === 2 && <Step2 />}
            {step === 3 && <Step3 />}
            {step === 4 && <Step4 />}
            {step === 5 && <Step5 />}
          </form>
        </FormProvider>
      </div>

      <div className="w-full max-w-3xl flex justify-between mt-16 pt-8 border-t border-gray-800">
        <button
          type="button"
          onClick={() => setStep((s) => s - 1)}
          disabled={step === 1 || isLoading}
          className="flex items-center gap-2 px-6 py-2.5 bg-[#312e81] hover:bg-[#3730a3] disabled:opacity-20 rounded font-bold uppercase text-[12px] transition-all"
        >
          <ChevronLeft size={18} /> Quay lại
        </button>

        {step < 5 && (
          <button
            type="button"
            onClick={handleNext}
            disabled={isLoading}
            className="flex items-center gap-2 px-8 py-2.5 bg-indigo-600 hover:bg-indigo-700 disabled:bg-indigo-900 rounded font-bold uppercase text-[12px] min-w-[140px] justify-center shadow-lg transition-all active:scale-95 shadow-indigo-500/30"
          >
            {isLoading ? (
              <Loader2 size={18} className="animate-spin" />
            ) : (
              <>
                Tiếp theo <ChevronRight size={18} />
              </>
            )}
          </button>
        )}
      </div>
    </div>
  );
}
