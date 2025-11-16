import GradientText from '../GradientText';

export default function AboutPage() {
  return (
    <div className="w-full flex flex-col items-center px-6 py-20 text-gray-300">
      {/* Hero */}
      <div className="max-w-3xl text-center mb-16 animate-fade-up" style={{ ['--delay']: '0s' }}>
        <h1 className="text-5xl font-bold mb-6">
          <GradientText
            colors={["orange", "red", "orange", "red", "orange"]}
            animationSpeed={10}
            showBorder={false}
            showBackground={false}
            className="hero-title animate-fade-in"
            style={{ ['--delay']: '0.06s' }}
          >
            About GroupFeast
          </GradientText>
        </h1>

        <p className="text-lg opacity-80 leading-relaxed animate-fade-up" style={{ ['--delay']: '0.12s' }}>
          GroupFeast is an AI-powered agent designed to remove the pain,
          confusion, and chaos from group food ordering. It understands your
          constraints, reasons like a human, and builds the perfect restaurant
          order — automatically.
        </p>
      </div>

      {/* Sections */}
      <div className="max-w-4xl space-y-16">
        <section
          className="bg-[#111]/40 backdrop-blur-xl border border-white/10 rounded-2xl p-10 shadow-xl shadow-black/40 animate-fade-up"
          style={{ ['--delay']: '0.18s' }}
        >
          <h2 className="text-2xl font-semibold mb-4 text-orange-400">Our Mission</h2>
          <p className="opacity-80">
            We want to remove the most annoying group problem: “What do we
            order?” Using agentic AI reasoning, GroupFeast chooses the best
            items from any restaurant based on your budget, preferences, and
            dietary filters.
          </p>
        </section>

        <section
          className="bg-[#111]/40 backdrop-blur-xl border border-white/10 rounded-2xl p-10 shadow-xl shadow-black/40 animate-fade-up"
          style={{ ['--delay']: '0.24s' }}
        >
          <h2 className="text-2xl font-semibold mb-4 text-orange-400">Why It Matters</h2>
          <p className="opacity-80">
            Ordering for groups is slow, confusing, and stressful. GroupFeast
            turns it into a 10-second experience — powered by Gemini and
            Zomato MCP.
          </p>
        </section>
      </div>
    </div>
  );
}
