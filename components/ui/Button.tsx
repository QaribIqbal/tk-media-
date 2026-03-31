import React from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "outline" | "ghost";
  size?: "sm" | "md" | "lg";
  href?: string;
  fullWidth?: boolean;
}

export const Button = ({
  className,
  variant = "primary",
  size = "md",
  href,
  fullWidth = false,
  ...props
}: ButtonProps) => {
  const baseStyles = "inline-flex items-center justify-center font-medium transition-all duration-300 rounded-full focus:outline-none disabled:opacity-50 disabled:pointer-events-none";
  
  const variants = {
    primary: "bg-electric-blue text-white hover:bg-electric-blue-hover shadow-lg hover:shadow-electric-blue/20 hover:-translate-y-0.5",
    secondary: "bg-teal text-black hover:opacity-90 shadow-md hover:-translate-y-0.5",
    outline: "border-2 border-electric-blue text-electric-blue hover:bg-electric-blue hover:text-white",
    ghost: "text-white/40 hover:text-white hover:bg-white/5",
  };

  const sizes = {
    sm: "px-4 py-2 text-sm",
    md: "px-6 py-3 text-base",
    lg: "px-8 py-4 text-lg",
  };

  const combinedClassName = cn(
    baseStyles, 
    variants[variant], 
    sizes[size], 
    fullWidth ? "w-full" : "",
    className
  );


  if (href) {
    return (
      <Link href={href} className={combinedClassName}>
        {props.children}
      </Link>
    );
  }

  return (
    <button className={combinedClassName} {...props}>
      {props.children}
    </button>
  );
};
