import GradientText from '../GradientText';

export default function FlowPage() {
  const steps = [
    {
      title: 'Smart Search',
      desc: 'Your keywords, budget, group size, and veg preferences are analyzed by Gemini and converted into an optimized restaurant search query.',
    },
    {
      title: 'Curated Cart Attempt',
      desc: "From Zomato’s 'Recommended' category, Gemini selects the highest-quality items based on constraints.",
    },
    {
      title: 'Fallback Attempt',
      desc: 'If curated items don’t meet constraints, the agent automatically expands to full category menus and re-evaluates.',
    },
    {
      title: 'Final Auto-Cart',
      desc: 'The agent generates a valid JSON list of items and sends it to Zomato MCP to build your cart instantly.',
    },
  ];

  return (
    <div className="w-full flex flex-col items-center px-6 py-20 text-gray-300">
      <h1 className="text-5xl font-bold bg-gradient-to-r from-orange-400 to-red-500 bg-clip-text text-transparent mb-14 animate-fade-up" style={{ ['--delay']: '0s' }}>
        <GradientText
          colors={["orange", "red", "orange", "red", "orange"]}
          animationSpeed={10}
          showBorder={false}
          showBackground={false}
          className="hero-title"
        >
          Flow
        </GradientText>
      </h1>

      <div className="max-w-5xl grid grid-cols-1 md:grid-cols-2 gap-10 stagger-grid">
        {steps.map((step, i) => (
          <div
            key={i}
            className="bg-[#111]/40 backdrop-blur-xl border border-white/10 rounded-2xl p-8 shadow-xl shadow-black/40 hover:shadow-orange-500/10 transition-all stagger-item animate-fade-up"
            style={{ ['--delay']: `${0.08 + i * 0.06}s` }}
          >
            <h3 className="text-xl font-semibold mb-2 text-orange-400">
              {i + 1}. {step.title}
            </h3>
            <p className="opacity-80 leading-relaxed">{step.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
