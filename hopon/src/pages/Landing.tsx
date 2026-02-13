import Navbar from "../components/layout/Navbar";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";

export default function Landing() {
  return (
    <>
      <Navbar />
      <div className="min-h-screen bg-hero bg-[var(--app-bg)] pt-32 px-6 relative overflow-hidden">
  <div className="absolute inset-0 pointer-events-none">
    <div className="absolute w-[700px] h-[700px] bg-glow blur-[140px] top-[-300px] left-[-300px] opacity-60" />
    <div className="absolute w-[700px] h-[700px] bg-glow blur-[140px] bottom-[-300px] right-[-300px] opacity-60" />
  </div>

        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-5xl md:text-6xl font-bold leading-tight mb-4">
  Find Your Next
  <span className="block bg-glow bg-clip-text text-transparent drop-shadow-[0_0_30px_rgba(99,102,241,0.6)]">
    Adventure
  </span>
</h1>

            <p className="text-lg opacity-90 mb-6">
              Connect with your community. Discover activities. Make memories.
            </p>

            <div className="flex gap-4">
              <Link
  to="/register"
  className="relative px-7 py-3 rounded-xl font-medium text-white bg-glow shadow-glow hover:scale-95 transition"
>
  Get Started
</Link>

<Link
  to="/feed"
  className="px-7 py-3 rounded-xl border border-white/20 text-white hover:bg-white/10 transition"
>
  Explore Activities
</Link>

            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
          >
            <div className="bg-white/10 backdrop-blur-lg rounded-3xl p-6 shadow-xl">
              <p className="text-xl font-semibold">
                Morning Hike at Sunset Peak
              </p>
              <p className="opacity-80 mt-2">
                Outdoor • 7:00 AM • 7/10 joined
              </p>
              <button className="mt-4 bg-primary-500 px-5 py-2 rounded-full hover:scale-95 transition">
                View Details
              </button>
            </div>
          </motion.div>
        </div>
      </div>
    </>
  );
}
