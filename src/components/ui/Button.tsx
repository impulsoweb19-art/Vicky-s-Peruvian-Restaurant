import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";
import Link from "next/link";
import type { AnchorHTMLAttributes } from "react";

const buttonStyles = cva(
  "inline-flex items-center justify-center gap-2 rounded-full px-7 py-3.5 font-sans text-sm font-semibold uppercase tracking-[0.08em] transition-all duration-300 ease-out focus-visible:outline-2 focus-visible:outline-offset-4",
  {
    variants: {
      variant: {
        primary:
          "bg-crimson text-cream shadow-[0_8px_30px_-8px_rgba(200,16,46,0.55)] hover:bg-crimson-dark hover:shadow-[0_12px_36px_-6px_rgba(200,16,46,0.65)] hover:-translate-y-0.5",
        gold: "bg-gold text-espresso shadow-[0_8px_30px_-10px_rgba(201,162,75,0.7)] hover:bg-gold-light hover:-translate-y-0.5",
        outline:
          "border border-cream/40 text-cream backdrop-blur-sm hover:border-gold hover:text-gold",
        ghost: "text-espresso hover:text-crimson",
      },
    },
    defaultVariants: { variant: "primary" },
  }
);

type ButtonProps = AnchorHTMLAttributes<HTMLAnchorElement> &
  VariantProps<typeof buttonStyles> & { href: string };

export function ButtonLink({ href, variant, className, children, ...props }: ButtonProps) {
  // Se usa un <a> nativo, en vez del <Link> de Next, para enlaces externos,
  // protocolos (tel:, mailto:) y archivos estáticos como /menu.pdf. Si se
  // dejara en manos de <Link>, Next intentaría una navegación de cliente
  // hacia una ruta inexistente y haría un prefetch que devuelve 404.
  const isFile = /\.[a-z0-9]{2,5}$/i.test(href.split(/[?#]/)[0]);
  const useNativeAnchor =
    href.startsWith("http") ||
    href.startsWith("tel:") ||
    href.startsWith("mailto:") ||
    isFile;
  const classes = cn(buttonStyles({ variant }), className);

  if (useNativeAnchor) {
    return (
      <a href={href} className={classes} {...props}>
        {children}
      </a>
    );
  }

  return (
    <Link href={href} className={classes} {...props}>
      {children}
    </Link>
  );
}
