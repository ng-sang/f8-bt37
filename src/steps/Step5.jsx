import { useFormContext } from "react-hook-form";

const Step5 = () => {
  const { watch } = useFormContext();
  return (
    <div className="text-left animate-in zoom-in duration-500">
      <h2 className="text-3xl font-bold mb-4 text-emerald-400 uppercase tracking-tighter">
        Hoàn thành! 🎉
      </h2>
      <div className="bg-[#0f172a] p-8 rounded-xl border border-gray-800 shadow-2xl">
        <pre className="text-emerald-300 font-mono text-sm leading-6 overflow-auto">
          {JSON.stringify(watch(), null, 2)}
        </pre>
      </div>
    </div>
  );
};
export default Step5;
