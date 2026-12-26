import Link from "next/link";
import type { ComponentProps } from "react";

const BASE =
  "inline-flex items-center justify-center gap-2 rounded-full font-medium transition duration-200 disabled:cursor-not-allowed disabled:opacity-60";

const VARIANTS = {
  primary: "live-shine bg-gradient-brand text-[#fff] font-semibold shadow-[0_8px_30px_-10px_rgb(124_58_237/0.8)] hover:-translate-y-0.5 hover:brightness-110",
  secondary: "border border-white/15 bg-white/[0.04] text-white hover:border-white/30 hover:bg-white/[0.08]",
  ghost: "text-slate-300 hover:bg-white/[0.06] hover:text-white",
  danger: "border border-red-400/30 text-red-300 hover:bg-red-400/10",
};

const SIZES = { sm: "h-11 px-4 text-sm", md: "h-11 px-5 text-sm", lg: "h-12 px-6 text-[0.9375rem]" };

export interface ButtonStyle {
  variant?: keyof typeof VARIANTS;
  size?: keyof typeof SIZES;
}

export const buttonClasses = ({ variant = "primary", size = "md" }: ButtonStyle = {}, className = "") =>
  `${BASE} ${VARIANTS[variant]} ${SIZES[size]} ${className}`;

export function ButtonLink({ variant, size, className, ...props }: ComponentProps<typeof Link> & ButtonStyle) {
  return <Link className={buttonClasses({ variant, size }, className)} {...props} />;
}

export function Button({ variant, size, className, type = "button", ...props }: ComponentProps<"button"> & ButtonStyle) {
  return <button type={type} className={buttonClasses({ variant, size }, className)} {...props} />;
}
