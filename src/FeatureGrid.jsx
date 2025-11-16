import SpotlightCard from "./SpotlightCard";
import "./FeatureGrid.css";

export default function FeatureGrid() {
  const features = [
    {
      icon: "🔍",
      title: "AI Smart Search",
      desc: "Gemini interprets your constraints and generates the optimal restaurant query."
    },
    {
      icon: "⚙️",
      title: "Constraint Engine",
      desc: "Easily set budget, group size, veg preferences and more."
    },
    {
      icon: "🤖",
      title: "AI Auto-Cart Builder",
      desc: "A multi-step agent that builds the perfect cart with fallback loops."
    }
  ];

  return (
    <div className="feature-grid">
      {features.map((f) => (
        <SpotlightCard
          key={f.title}
          className="feature-card"
          spotlightColor="rgba(255, 120, 0, 0.25)"
        >
          <div className="feature-inner">
            <div className="feature-icon">{f.icon}</div>
            <h3 className="feature-title">{f.title}</h3>
            <p className="feature-desc">{f.desc}</p>
          </div>
        </SpotlightCard>
      ))}
    </div>
  );
}
