import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "cn"
import { Slot } from "radix-ui"

const buttonVariants = cva(
  "inline-flex shrink-0 cursor-pointer items-center justify-center gap-2 rounded-full border font-semibold whitespace-nowrap transition-[background-color,border-color,box-shadow,filter] duration-200 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        default:
          "border-white/25 bg-linear-to-r from-[#1a4fc4] to-[#0f6fcb] text-white shadow-[0_0_26px_rgb(var(--isik)/0.38)] hover:shadow-[0_0_36px_rgb(var(--isik)/0.62)] hover:brightness-110",
        outline: "border-trace bg-surface/70 hover:border-primary hover:bg-accent",
      },
      size: {
        default: "h-11 px-6 text-sm",
        sm: "h-10 px-4 text-sm",
        lg: "h-13 px-7 text-base",
      },
    },
    defaultVariants: { variant: "default", size: "default" },
  }
)

function Button({
  className,
  variant = "default",
  size = "default",
  asChild = false,
  ...props
}: React.ComponentProps<"button"> & VariantProps<typeof buttonVariants> & { asChild?: boolean }) {
  const Comp = asChild ? Slot.Root : "button"
  return (
    <Comp data-slot="button" className={cn(buttonVariants({ variant, size, className }))} {...props} />
  )
}

export { Button, buttonVariants }
