"use client";
import type { ButtonHTMLAttributes, ReactNode } from "react";
import {twMerge} from "tailwind-merge";
export function Frame({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={twMerge("w-full max-w-[450px] rounded-[24px] border border-neutral-200 bg-neutral-100 p-1 font-sans text-neutral-900 dark:border-neutral-800 dark:bg-neutral-900 dark:text-neutral-100",className)}
    >
      {children}
    </div>
  );
}
export function Panel({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={twMerge("rounded-[20px] border border-neutral-200 bg-white p-4 dark:border-neutral-800 dark:bg-neutral-950",className)}
    >
      {children}
    </div>
  );
}
export function Action({
  children,
  className = "",
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button
      type="button"
      {...props}
      className={twMerge("inline-flex min-h-8 items-center justify-center gap-2 rounded-full bg-neutral-900 px-3 py-2 text-xs text-white transition-[opacity,transform] active:scale-[.96] disabled:opacity-40 dark:bg-white dark:text-neutral-950",className)}
    >
      {children}
    </button>
  );
}
export function Segments({
  items,
  value,
  onChange,
  label,
}: {
  items: string[];
  value: string;
  onChange: (v: string) => void;
  label: string;
}) {
  return (
    <div
      role="group"
      aria-label={label}
      className="inline-flex rounded-full bg-neutral-100 p-0.5 dark:bg-neutral-800"
    >
      {items.map((item) => (
        <button
          key={item}
          type="button"
          aria-pressed={value === item}
          onClick={() => onChange(item)}
          className={`rounded-full px-3 py-1 text-[11px] transition-[background-color,color] ${value === item ? "bg-white text-neutral-900 shadow-sm dark:bg-neutral-600 dark:text-white" : "text-neutral-500"}`}
        >
          {item}
        </button>
      ))}
    </div>
  );
}
export function Avatar({
  name,
  className = "",
}: {
  name: string;
  className?: string;
}) {
  return (
    <span
      aria-hidden="true"
      className={`flex size-8 shrink-0 items-center justify-center rounded-full bg-neutral-100 text-[10px] text-neutral-600 dark:bg-neutral-800 dark:text-neutral-300 ${className}`}
    >
      {name
        .split(" ")
        .map((v) => v[0])
        .slice(0, 2)
        .join("")}
    </span>
  );
}
