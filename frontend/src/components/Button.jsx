// src/components/Button.jsx
import React from 'react';
import clsx from 'clsx';

const Button = ({ children, variant = 'primary', size = 'md', fullWidth = false, icon, className, ...props }) => {
  const base = 'inline-flex items-center justify-center rounded-full font-semibold transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2 active:scale-95';
  const variants = {
    primary: 'bg-gradient-to-r from-pink-500 to-violet-600 text-white shadow-lg hover:brightness-110',
    secondary: 'bg-white/10 text-purple-100 border border-purple-400/30 hover:bg-white/20',
  };
  const sizes = {
    sm: 'px-4 py-2 text-sm',
    md: 'px-6 py-3 text-base',
    lg: 'px-8 py-4 text-lg',
  };

  return (
    <button
      className={clsx(base, variants[variant], sizes[size], fullWidth && 'w-full', className)}
      {...props}
    >
      {icon && <span className="mr-2">{icon}</span>}
      {children}
    </button>
  );
};

export default Button;
