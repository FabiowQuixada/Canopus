'use client';

import { useFormStatus } from "react-dom";

type SubmitButtonProps = {
  label: string;
  loadingLabel: string;
};

export default function SubmitButton({ 
    label, 
    loadingLabel
 }: SubmitButtonProps) {
    
  const { pending } = useFormStatus();

  return (
    <button
        type="submit"
        disabled={pending}
        className="inline-flex w-full items-center justify-center rounded-lg bg-indigo-600 px-3 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-500 disabled:cursor-not-allowed disabled:bg-indigo-400 disabled:opacity-80"
    >
        {pending ? loadingLabel : label}
    </button>
  );
}