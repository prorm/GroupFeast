import GradientText from "../GradientText";
export default function ContactPage() {
  return (
    <div className="w-full flex flex-col items-center px-6 py-20 text-gray-300">
      <div className="animate-fade-up" style={{ ['--delay']: '0s' }}>
        <GradientText
          colors={["orange", "red", "orange", "red", "orange"]}
          animationSpeed={10}
          showBorder={false}
          showBackground={false}
          className="hero-title"
        >
          Contact
        </GradientText>
      </div>

      <div className="max-w-xl bg-[#111]/40 backdrop-blur-xl border border-white/10 rounded-2xl p-10 shadow-xl shadow-black/40 space-y-6 animate-fade-up" style={{ ['--delay']: '0.12s' }}>
        <p className="opacity-80 leading-relaxed text-center animate-fade-up" style={{ ['--delay']: '0.18s' }}>
          We'd love to hear from you! For collaborations, feedback, or queries about the GroupFeast agent, reach out anytime.
        </p>

        <div className="space-y-3 text-center">
          <p className="text-lg animate-fade-up" style={{ ['--delay']: '0.22s' }}>
            <span className="text-orange-400">Developed by :</span> Pranav Mane
          </p>
          <p className="text-lg animate-fade-up" style={{ ['--delay']: '0.26s' }}>
            <span className="text-orange-400">GitHub:</span> github.com/prorm
          </p>
          <p className="text-lg animate-fade-up" style={{ ['--delay']: '0.3s' }}>
            <span className="text-orange-400">Email:</span> pranavrmane@gmail.com
          </p>
        </div>
      </div>
    </div>
  );
}
