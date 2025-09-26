import React from 'react';

const Input = ({ 
  type = 'text', 
  variant = 'text',
  className = '', 
  error = false,
  ...props 
}) => {
  const baseClasses = 'w-full px-4 py-3 border rounded-md transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-0';
  
  const variants = {
    text: 'border-gray-300 focus:ring-primary focus:border-transparent',
    select: 'border-gray-300 focus:ring-primary focus:border-transparent bg-surface',
  };
  
  const errorClasses = error 
    ? 'border-red-300 focus:ring-red-500 focus:border-red-500' 
    : variants[variant];
  
  const classes = `${baseClasses} ${errorClasses} ${className}`;
  
  return (
    <input
      type={type}
      className={classes}
      {...props}
    />
  );
};

export default Input;