"use client";

import Link, { type LinkProps } from "next/link";
import type { ButtonHTMLAttributes, ReactNode } from "react";
import { trackEvent } from "@/lib/analytics";

type EventParams = Record<string, string | number | boolean>;

export function TrackedLink({
  event,
  params,
  children,
  className,
  rel,
  ...rest
}: LinkProps & {
  event: string;
  params?: EventParams;
  children: ReactNode;
  className?: string;
  rel?: string;
}) {
  return (
    <Link
      {...rest}
      rel={rel}
      className={className}
      onClick={() => trackEvent(event, params)}
    >
      {children}
    </Link>
  );
}

export function TrackedSubmitButton({
  event,
  params,
  children,
  ...rest
}: ButtonHTMLAttributes<HTMLButtonElement> & {
  event: string;
  params?: EventParams;
  children: ReactNode;
}) {
  return (
    <button {...rest} onClick={() => trackEvent(event, params)}>
      {children}
    </button>
  );
}
