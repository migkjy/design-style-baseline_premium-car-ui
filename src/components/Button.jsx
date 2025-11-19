import React from 'react';

const Button = ({ variant = 'primary', children, className = '', ...props }) => {
  const baseClasses = 'font-primary transition-all duration-200 cursor-pointer';
  
  const variants = {
    primary: 'bg-gradient-to-r from-primary-blue to-[#005DFF] text-text-inverse px-8 py-4 rounded-pill shadow-floating-button hover:shadow-lg hover:opacity-90',
    secondary: 'bg-white border-2 border-primary-blue text-primary-blue px-7 py-[14px] rounded-pill hover:bg-primary-blue hover:text-white',
    tertiary: 'bg-gray-light text-text-body rounded-soft px-4 py-2 hover:bg-gray-200',
  };

  return (
    <button
      className={`${baseClasses} ${variants[variant]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
};

export default Button;

