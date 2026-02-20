import { useNavigate } from "react-router-dom";

const features = [
  {
    icon: "🔍",
    title: "Exercise Search",
    description: "Search thousands of exercises by name, muscle group, or equipment. Get detailed instructions and animated previews.",
    path: "/exercises",
    color: "bg-blue-50 border-blue-100",
    iconBg: "bg-blue-100",
  },
  {
    icon: "💪",
    title: "Muscle Visualizer",
    description: "Highlight specific muscle groups on an anatomical model. Perfect for understanding which muscles an exercise targets.",
    path: "/muscle-visualizer",
    color: "bg-emerald-50 border-emerald-100",
    iconBg: "bg-emerald-100",
  },
  {
    icon: "🔥",
    title: "Muscle Heatmap",
    description: "Generate a color-coded heatmap showing activation intensity across multiple muscle groups simultaneously.",
    path: "/heatmap",
    color: "bg-orange-50 border-orange-100",
    iconBg: "bg-orange-100",
  },
  {
    icon: "🏋️",
    title: "Workout Visualizer",
    description: "Visualize your full workout — see primary and secondary muscles targeted across all your exercises at once.",
    path: "/workout",
    color: "bg-purple-50 border-purple-100",
    iconBg: "bg-purple-100",
  },
];

const steps = [
  {
    number: "01",
    title: "Search Exercises",
    description: "Browse our extensive exercise database and find the perfect movements for your goals.",
  },
  {
    number: "02",
    title: "Visualize Muscles",
    description: "See exactly which muscles are being worked with beautiful anatomical visualizations.",
  },
  {
    number: "03",
    title: "Plan Your Workout",
    description: "Build a balanced workout by visualizing muscle activation across all your chosen exercises.",
  },
];

const stats = [
  { value: "1,000+", label: "Exercises" },
  { value: "50+", label: "Muscle Groups" },
  { value: "3", label: "Visualization Modes" },
  { value: "100%", label: "Free to Use" },
];

const Home = () => {
  const navigate = useNavigate();

  return (
    <div className="space-y-24 pb-16">

      {/* Hero Section */}
      <section className="relative text-center pt-16 pb-8">
        <div className="absolute inset-0 -z-10 overflow-hidden">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-gradient-to-b from-zinc-100 to-transparent rounded-full blur-3xl opacity-60" />
        </div>

        <div className="inline-flex items-center gap-2 bg-zinc-900 text-white text-xs font-medium px-4 py-2 rounded-full mb-6">
          <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
          Powered by ExerciseDB & Muscle Visualizer API
        </div>

        <h1 className="text-5xl sm:text-6xl lg:text-7xl font-black text-zinc-900 leading-tight tracking-tight mb-6">
          Train Smarter,<br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-zinc-600 to-zinc-400">
            See Every Muscle
          </span>
        </h1>

        <p className="text-lg text-zinc-500 max-w-2xl mx-auto mb-10 leading-relaxed">
          Explore thousands of exercises, visualize muscle activation in real-time,
          and build perfectly balanced workouts with beautiful anatomical insights.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <button
            onClick={() => navigate("/exercises")}
            className="bg-zinc-900 text-white px-8 py-4 rounded-2xl font-semibold text-base hover:bg-zinc-700 active:scale-95 transition-all duration-200 shadow-lg shadow-zinc-200"
          >
            🔍 Search Exercises
          </button>
          <button
            onClick={() => navigate("/muscle-visualizer")}
            className="bg-white text-zinc-900 px-8 py-4 rounded-2xl font-semibold text-base border border-zinc-200 hover:bg-zinc-50 active:scale-95 transition-all duration-200"
          >
            💪 Visualize Muscles
          </button>
        </div>
      </section>

      {/* Stats Section */}
      <section className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {stats.map((stat) => (
          <div
            key={stat.label}
            className="bg-white rounded-2xl border border-zinc-100 shadow-sm p-6 text-center"
          >
            <p className="text-3xl font-black text-zinc-900 mb-1">{stat.value}</p>
            <p className="text-sm text-zinc-500 font-medium">{stat.label}</p>
          </div>
        ))}
      </section>

      {/* Features Section */}
      <section>
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-black text-zinc-900 mb-4">
            Everything You Need
          </h2>
          <p className="text-zinc-500 max-w-xl mx-auto">
            Four powerful tools to help you understand your body, plan smarter workouts,
            and achieve your fitness goals faster.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {features.map((feature) => (
            <div
              key={feature.title}
              onClick={() => navigate(feature.path)}
              className={`
                group rounded-2xl border p-6 cursor-pointer
                hover:shadow-md hover:-translate-y-1 transition-all duration-200
                ${feature.color}
              `}
            >
              <div className={`w-12 h-12 rounded-xl flex items-center justify-center text-2xl mb-4 ${feature.iconBg}`}>
                {feature.icon}
              </div>
              <h3 className="text-lg font-bold text-zinc-900 mb-2 group-hover:text-zinc-700">
                {feature.title}
              </h3>
              <p className="text-sm text-zinc-600 leading-relaxed">
                {feature.description}
              </p>
              <div className="mt-4 flex items-center gap-1 text-sm font-semibold text-zinc-900">
                Get Started
                <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* How It Works Section */}
      <section>
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-black text-zinc-900 mb-4">
            How It Works
          </h2>
          <p className="text-zinc-500 max-w-xl mx-auto">
            Three simple steps to smarter, more effective training.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {steps.map((step, index) => (
            <div key={step.number} className="relative">
              {index < steps.length - 1 && (
                <div className="hidden md:block absolute top-8 left-[60%] w-full h-px bg-zinc-200 z-0" />
              )}
              <div className="relative z-10 bg-white rounded-2xl border border-zinc-100 shadow-sm p-6">
                <div className="text-4xl font-black text-zinc-100 mb-4">{step.number}</div>
                <h3 className="text-lg font-bold text-zinc-900 mb-2">{step.title}</h3>
                <p className="text-sm text-zinc-500 leading-relaxed">{step.description}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-zinc-900 rounded-3xl p-10 sm:p-16 text-center">
        <h2 className="text-3xl sm:text-4xl font-black text-white mb-4">
          Ready to Train Smarter?
        </h2>
        <p className="text-zinc-400 max-w-xl mx-auto mb-8">
          Start exploring exercises and visualizing your muscle activation today. No sign-up required.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <button
            onClick={() => navigate("/exercises")}
            className="bg-white text-zinc-900 px-8 py-4 rounded-2xl font-semibold text-base hover:bg-zinc-100 active:scale-95 transition-all duration-200"
          >
            🔍 Explore Exercises
          </button>
          <button
            onClick={() => navigate("/workout")}
            className="bg-zinc-800 text-white px-8 py-4 rounded-2xl font-semibold text-base border border-zinc-700 hover:bg-zinc-700 active:scale-95 transition-all duration-200"
          >
            🏋️ Plan a Workout
          </button>
        </div>
      </section>

    </div>
  );
};

export default Home;
