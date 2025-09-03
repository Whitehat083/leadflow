import React from 'react';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string;
  name: string;
}

const Input: React.FC<InputProps> = ({ label, name, type = 'text', ...props }) => {
  return (
    <div>
      <label htmlFor={name} className="block text-sm font-medium text-neutral-300">
        {label}
      </label>
      <input
        type={type}
        id={name}
        name={name}
        className="mt-1 block w-full px-3 py-2 bg-white/5 border border-white/20 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-background focus:ring-primary sm:text-sm"
        {...props}
      />
    </div>
  );
};

export default Input;