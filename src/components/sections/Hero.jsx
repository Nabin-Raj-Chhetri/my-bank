import { PlayCircle } from "lucide-react";
import { useNavigate } from "react-router-dom";
export default function Hero() {
  const navigate = useNavigate();
  return (
    <div className="min-h-[85vh] grid lg:grid-cols-2 gap-12 items-center px-10 py-20">
      {/* LEFT */}
      <div>
        <span className="inline-block bg-emerald-100 text-emerald-600 px-3 py-1 rounded-full text-sm mb-4">
          🚀 Learn smarter, not harder
        </span>

        <h1 className="text-5xl lg:text-6xl font-bold mb-6 leading-tight tracking-tight">
          Build Skills That{" "}
          <span className="bg-gradient-to-r from-emerald-600 to-indigo-600 bg-clip-text text-transparent">
            Actually Matter
          </span>
        </h1>

        <p className="text-gray-600 mb-8 text-lg leading-relaxed max-w-lg">
          Track your learning, stay consistent, and reach your goals faster with structured courses and real progress
          insights.
        </p>

        <div className="flex gap-4 mb-8">
          <button
            onClick={() => navigate("/auth")}
            aria-label="Get Started"
            className="bg-emerald-600 text-white px-6 py-3 rounded-lg"
          >
            Get Started
          </button>

          <button
            aria-label="Watch Demo"
            className="flex items-center gap-2 border px-6 py-3 rounded-lg hover:bg-indigo-50 transition"
          >
            <PlayCircle size={18} /> Watch Demo
          </button>
        </div>

        <div className="flex gap-10 text-sm text-gray-500">
          <div>
            <p className="font-bold text-black text-xl">10K+</p>
            Students
          </div>
          <div>
            <p className="font-bold text-black text-xl">120+</p>
            Courses
          </div>
          <div>
            <p className="font-bold text-black text-xl">95%</p>
            Success Rate
          </div>
        </div>
      </div>

      {/* RIGHT */}
      <div className="relative flex justify-center items-center">
        <div className="absolute w-80 h-80 bg-gradient-to-tr from-emerald-400 to-indigo-400 rounded-full blur-3xl opacity-30"></div>

        <div className="relative bg-white p-3 rounded-2xl shadow-2xl">
          <img
            src="https://images.unsplash.com/photo-1519389950473-47ba0277781c"
            alt="learning"
            className="rounded-xl w-full max-w-lg object-cover"
          />
        </div>
      </div>
    </div>
  );
}
