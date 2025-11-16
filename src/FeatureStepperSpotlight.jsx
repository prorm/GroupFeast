import SpotlightCard from "./SpotlightCard";
import Stepper, { Step } from "./Stepper";
import "./FeatureStepperSpotlight.css";

export default function FeatureStepperSpotlight() {
  return (
    <div className="feature-stepper-spotlight-section">
     <SpotlightCard spotlightColor="rgba(255, 120, 0, 0.25)" className="gf-spotlight">
  <div className="gf-stepper-clean">
    <Stepper initialStep={1}>
      <Step>
        <h2>AI Smart Search</h2>
        <p>Gemini analyzes your constraints…</p>
      </Step>
      <Step>
        <h2>Group Constraints</h2>
        <p>Budget, veg, people…</p>
      </Step>
      <Step>
        <h2>Auto-Cart Builder</h2>
        <p>Curated → fallback → general…</p>
      </Step>
      <Step>
        <h2>Final Summary</h2>
        <p>Your optimized cart…</p>
      </Step>
    </Stepper>
  </div>
</SpotlightCard>


    </div>
  );
}
