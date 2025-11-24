import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline';
  fullWidth?: boolean;
}

export const Button: React.FC<ButtonProps> = ({ 
  children, 
  variant = 'primary', 
  fullWidth = false, 
  className = '', 
  ...props 
}) => {
  const baseStyles = "px-6 py-3 rounded-xl font-bold transition-all transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100 shadow-sm";
  
  const variants = {
    primary: "bg-brand-blue text-white hover:bg-blue-600 border-b-4 border-blue-700 active:border-b-0 active:translate-y-1",
    secondary: "bg-brand-yellow text-gray-900 hover:bg-yellow-400 border-b-4 border-yellow-500 active:border-b-0 active:translate-y-1",
    outline: "border-2 border-gray-300 text-gray-600 hover:border-brand-blue hover:text-brand-blue bg-white"
  };

  return (
    <button 
      className={`${baseStyles} ${variants[variant]} ${fullWidth ? 'w-full' : ''} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
};
