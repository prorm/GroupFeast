import React, { useState, Children } from "react";
import { motion, AnimatePresence } from "framer-motion";
import "./Stepper.css";

export default function Stepper({
  children,
  initialStep = 1,
  nextButtonText = "Next",
  backButtonText = "Back",
  onStepChange = () => {},
  onFinalStepCompleted = () => {}
}) {

  const totalSteps = Children.count(children);
  const [currentStep, setCurrentStep] = useState(initialStep);

  const goNext = () => {
    if (currentStep < totalSteps) {
      setCurrentStep(currentStep + 1);
      onStepChange(currentStep + 1);
    } else {
      onFinalStepCompleted();
    }
  };

  const goBack = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
      onStepChange(currentStep - 1);
    }
  };

  return (
    <div className="gf-stepper">
      {/* Header */}
      <div className="gf-stepper-header">
        {[...Array(totalSteps)].map((_, i) => {
          const step = i + 1;
          return (
            <React.Fragment key={step}>
              <div className={`gf-step-circle ${currentStep === step ? "active" : ""}`}>
                {step}
              </div>

              {step !== totalSteps && (
                <div className="gf-step-line" />
              )}
            </React.Fragment>
          );
        })}
      </div>

      {/* Step Content */}
      <div className="gf-step-content">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentStep}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
          >
            {children[currentStep - 1]}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Controls */}
      <div className="gf-stepper-controls">
        <button
          className="gf-btn gf-btn-secondary"
          onClick={goBack}
          disabled={currentStep === 1}
        >
          {backButtonText}
        </button>

        <button
          className="gf-btn gf-btn-primary"
          onClick={goNext}
        >
          {currentStep === totalSteps ? "Finish" : nextButtonText}
        </button>
      </div>
    </div>
  );
}
export function Step({ children }) {
  return <div className="gf-step">{children}</div>;
}