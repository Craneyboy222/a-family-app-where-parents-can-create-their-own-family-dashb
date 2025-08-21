import React, { useState } from 'react';
import Stepper from './Stepper';

interface WizardProps {
  steps: React.ReactNode[];
  stepTitles: string[];
}

const Wizard: React.FC<WizardProps> = ({ steps, stepTitles }) => {
  const [currentStep, setCurrentStep] = useState(0);

  const nextStep = () => {
    setCurrentStep((prev) => Math.min(prev + 1, steps.length - 1));
  };

  const prevStep = () => {
    setCurrentStep((prev) => Math.max(prev - 1, 0));
  };

  return (
    <div>
      <Stepper steps={stepTitles.map(title => ({ title }))} currentStep={currentStep} />
      <div className="mt-8">{steps[currentStep]}</div>
      <div className="mt-4 flex justify-between">
        <button onClick={prevStep} disabled={currentStep === 0} className="btn">Back</button>
        <button onClick={nextStep} disabled={currentStep === steps.length - 1} className="btn">Next</button>
      </div>
    </div>
  );
};

export default Wizard;