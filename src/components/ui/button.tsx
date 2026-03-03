import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-btn font-semibold ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus focus-visible:ring-offset-2 disabled:pointer-events-none disabled:bg-slate-200 disabled:text-slate-400 disabled:border-slate-200 duration-fast ease-standard [&_svg]:pointer-events-none [&_svg]:size-5 [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        default: "bg-primary text-surface hover:bg-theme-primary-hover active:bg-theme-primary-active",
        secondary: "bg-surface text-primary border border-primary hover:bg-theme-primary-subtle hover:border-theme-primary-hover active:bg-slate-100",
        tertiary: "bg-transparent text-primary hover:bg-slate-100 active:bg-slate-200",
        // Retaining standard shadcn variants
        destructive: "bg-error text-surface hover:bg-error/90",
        outline: "border border-border bg-surface hover:bg-bg-subtle hover:text-text",
        ghost: "hover:bg-bg-subtle hover:text-text",
        link: "text-link px-0 py-0 h-auto hover:bg-transparent",
      },
      size: {
        default: "h-11 px-[18px]", /* 44px height */
        sm: "h-10 px-[14px] text-body-sm",  /* 40px height */
        lg: "h-12 px-[20px]", /* 48px height */
        icon: "h-11 w-11", /* 44px x 44px */
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return <Comp className={cn(buttonVariants({ variant, size, className }))} ref={ref} {...props} />;
  },
);
Button.displayName = "Button";

export { Button, buttonVariants };
