
import React from 'react';

interface StepperProps {
  steps: string[];
  currentStep: number;
}

const Stepper: React.FC<StepperProps> = ({ steps, currentStep }) => {
  return (
    <nav aria-label="Progress">
      <ol role="list" className="space-y-4 md:flex md:space-x-8 md:space-y-0">
        {steps.map((step, stepIdx) => {
          const stepNumber = stepIdx + 1;
          const isCompleted = stepNumber < currentStep;
          const isActive = stepNumber === currentStep;

          return (
            <li key={step} className="md:flex-1">
              <div className={`group flex flex-col border-l-4 py-2 pl-4 transition-colors md:border-l-0 md:border-t-4 md:pb-0 md:pl-0 md:pt-4 ${
                isCompleted 
                  ? 'border-vibrantPink' 
                  : isActive 
                  ? 'border-vibrantPink' 
                  : 'border-lightRose group-hover:border-softPinkBorder'
              }`}>
                <span className={`text-sm font-medium transition-colors ${
                  isCompleted 
                    ? 'text-vibrantPink' 
                    : isActive 
                    ? 'text-vibrantPink' 
                    : 'text-mediumGray group-hover:text-charcoal'
                }`}>{`Step ${stepNumber}`}</span>
                <span className="text-sm font-semibold">{step}</span>
              </div>
            </li>
          );
        })}
      </ol>
    </nav>
  );
};

export default Stepper;
