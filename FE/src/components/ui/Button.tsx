import * as React from 'react'
import { Link, type LinkProps } from 'react-router-dom'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '@/lib/utils'

const buttonVariants = cva(
  'inline-flex items-center justify-center gap-2 whitespace-nowrap font-sans font-semibold transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary disabled:pointer-events-none disabled:opacity-50 cursor-pointer select-none',
  {
    variants: {
      variant: {
        primary:
          'bg-primary text-ink hover:bg-primary-hover active:bg-primary-dark shadow-[var(--shadow-xs)]',
        secondary:
          'bg-secondary text-white hover:bg-secondary-hover active:bg-secondary-dark shadow-[var(--shadow-xs)]',
        dark: 'bg-ink text-white hover:bg-[#2f3a2f] shadow-[var(--shadow-xs)]',
        outline:
          'border border-line bg-surface text-ink hover:border-ink/40 hover:bg-surface-muted',
        'outline-green':
          'border border-secondary text-secondary bg-transparent hover:bg-secondary-light',
        ghost: 'bg-transparent text-ink hover:bg-surface-muted',
        link: 'bg-transparent text-secondary underline-offset-4 hover:underline p-0 h-auto',
      },
      size: {
        sm: 'h-9 px-3.5 text-sm rounded-[var(--radius-md)]',
        md: 'h-11 px-5 text-[15px] rounded-[var(--radius-md)]',
        lg: 'h-12 px-6 text-base rounded-[var(--radius-lg)]',
        icon: 'h-10 w-10 rounded-[var(--radius-md)]',
      },
    },
    defaultVariants: {
      variant: 'primary',
      size: 'md',
    },
  },
)

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  to?: LinkProps['to']
  href?: string
  target?: string
  rel?: string
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, to, href, children, type = 'button', ...props }, ref) => {
    const classes = cn(buttonVariants({ variant, size, className }))

    if (to) {
      return (
        <Link to={to} className={classes}>
          {children}
        </Link>
      )
    }

    if (href) {
      return (
        <a
          href={href}
          target={props.target}
          rel={props.rel ?? (props.target === '_blank' ? 'noopener noreferrer' : undefined)}
          className={classes}
        >
          {children}
        </a>
      )
    }

    return (
      <button ref={ref} type={type} className={classes} {...props}>
        {children}
      </button>
    )
  },
)

Button.displayName = 'Button'
