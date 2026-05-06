"use client";

import * as React from "react";
import Link from "next/link";
import { cn } from "@/lib/cn";

type Common = {
  variant?: "primary" | "secondary" | "ghost";
  size?: "md" | "lg";
  className?: string;
  children: React.ReactNode;
};

type ButtonProps = Common & React.ButtonHTMLAttributes<HTMLButtonElement> & { href?: never };
type ButtonLinkProps = Common & { href: string } & Omit<React.ComponentProps<typeof Link>, "href">;

export function Button(props: ButtonProps | ButtonLinkProps) {
  const variant = props.variant ?? "primary";
  const size = props.size ?? "lg";

  const base =
    "inline-flex items-center justify-center rounded-2xl font-semibold tracking-tight transition-[transform,background-color,border-color,color,box-shadow,opacity] active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-900/10 dark:focus-visible:ring-white/15 disabled:opacity-50 disabled:pointer-events-none";
  const sizes =
    size === "lg" ? "h-12 px-5 text-[15px]" : "h-10 px-4 text-[14px]";

  const variants =
    variant === "primary"
      ? "bg-zinc-900 text-white shadow-[0_1px_0_rgba(255,255,255,0.08),0_12px_30px_rgba(0,0,0,0.16)] hover:bg-zinc-800 hover:shadow-[0_1px_0_rgba(255,255,255,0.08),0_16px_40px_rgba(0,0,0,0.18)] dark:bg-white dark:text-zinc-900 dark:hover:bg-zinc-100 dark:shadow-[0_1px_0_rgba(0,0,0,0.04),0_14px_40px_rgba(0,0,0,0.55)]"
      : variant === "secondary"
        ? "bg-white text-zinc-900 border border-zinc-200 shadow-sm hover:bg-zinc-50 hover:shadow-md dark:bg-zinc-950 dark:text-zinc-50 dark:border-white/10 dark:hover:bg-white/10"
        : "bg-transparent text-zinc-700 hover:bg-zinc-100 dark:text-zinc-300 dark:hover:bg-white/10";

  const cls = cn(base, sizes, variants, props.className);

  if ("href" in props && typeof props.href === "string") {
    const { href, children, className, ...rest } = props;
    return (
      <Link href={href} className={cn(cls, className)} {...rest}>
        {children}
      </Link>
    );
  }

  const { className, children, ...rest } = props;
  return (
    <button className={cn(cls, className)} {...rest}>
      {children}
    </button>
  );
}
