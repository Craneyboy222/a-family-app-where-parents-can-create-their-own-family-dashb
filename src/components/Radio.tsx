import React from 'react';

interface RadioProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string;
}

const Radio: React.FC<RadioProps> = ({ label, ...props }) => (
  <div className="flex items-center mb-4">
    <input type="radio" className="form-radio h-5 w-5 text-blue-600" {...props} />
    <label className="ml-2 text-gray-700">{label}</label>
  </div>
);

export default Radio;