import React from 'react';

interface Step {
  title: string;
  description?: string;
}

interface StepperProps {
  steps: Step[];
  currentStep: number;
}

const Stepper: React.FC<StepperProps> = ({ steps, currentStep }) => {
  return (
    <div className="flex items-center">
      {steps.map((step, index) => (
        <div key={index} className="flex-1">
          <div className={`flex items-center ${index < steps.length - 1 ? 'mr-8' : ''}`} aria-current={currentStep === index ? 'step' : undefined}>
            <span className={`flex items-center justify-center h-10 w-10 rounded-full ${index <= currentStep ? 'bg-blue-500 text-white' : 'bg-gray-300'}`}>{index + 1}</span>
            <div className="ml-4 text-sm font-medium text-gray-900">{step.title}</div>
          </div>
          {step.description && <div className="text-sm text-gray-500 mt-1">{step.description}</div>}
        </div>
      ))}
    </div>
  );
};

export default Stepper;