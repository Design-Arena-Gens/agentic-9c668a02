import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center rounded-sm border px-2 py-0.5 text-xs font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-brand-9/40 focus:ring-offset-2",
  {
    variants: {
      variant: {
        neutral:
          "border-neutral-4/40 bg-neutral-3 text-neutral-11 hover:bg-neutral-4",
        brand:
          "border-brand-5/40 bg-brand-3 text-brand-11 hover:bg-brand-4",
        success:
          "border-success-5/40 bg-success-1 text-success-11 hover:bg-success-5/20",
        warning:
          "border-warning-5/40 bg-warning-1 text-warning-11 hover:bg-warning-5/20",
        danger:
          "border-danger-5/40 bg-danger-1 text-danger-11 hover:bg-danger-5/20",
      },
    },
    defaultVariants: {
      variant: "neutral",
    },
  }
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, ...props }: BadgeProps) {
  return (
    <div className={cn(badgeVariants({ variant }), className)} {...props} />
  );
}

export { Badge, badgeVariants };
