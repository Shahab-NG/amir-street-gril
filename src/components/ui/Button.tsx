import { motion } from 'framer-motion'
import type { ReactNode } from 'react'

interface ButtonProps {
  children: ReactNode
  variant?: 'primary' | 'outline' | 'dark' | 'ghost'
  size?: 'sm' | 'md' | 'lg'
  className?: string
  onClick?: () => void
  type?: 'button' | 'submit'
  fullWidth?: boolean
}

export default function Button({
  children,
  variant = 'primary',
  size = 'md',
  className = '',
  onClick,
  type = 'button',
  fullWidth = false,
}: ButtonProps) {
  const base =
    'inline-flex items-center justify-center gap-2 font-heading font-bold cursor-pointer select-none transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 tracking-wide'

  const variants = {
    primary: 'bg-primary text-white hover:bg-red-700 shadow-md hover:shadow-lg',
    outline:
      'border-2 border-primary text-primary bg-transparent hover:bg-primary hover:text-white',
    dark:  'bg-dark text-white hover:bg-dark-2 shadow-md hover:shadow-lg',
    ghost: 'text-primary underline-offset-4 hover:underline',
  }

  const sizes = {
    sm: 'px-5 py-2.5 text-xs rounded-sm',
    md: 'px-7 py-3 text-sm rounded-sm',
    lg: 'px-9 py-4 text-base rounded-sm',
  }

  return (
    <motion.button
      type={type}
      whileHover={{ scale: 1.03 }}
      whileTap={{ scale: 0.97 }}
      transition={{ type: 'spring', stiffness: 400, damping: 25 }}
      className={`${base} ${variants[variant]} ${sizes[size]} ${fullWidth ? 'w-full' : ''} ${className}`}
      onClick={onClick}
    >
      {children}
    </motion.button>
  )
}
