"use client";

import { motion } from "framer-motion";
export default function Hero() {
  return (
    <section className="relative flex flex-col items-center justify-center text-center py-32 px-4">
<div className="absolute w-96 h-96 bg-blue-500/20 blur-3xl rounded-full"></div>
<motion.h1
  initial={{ opacity: 0, y: 40 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ duration: 1 }}
  className="text-5xl md:text-7xl font-bold mb-6 max-w-5xl"
>
  Build Your Career With{" "}
  <span className="bg-gradient-to-r from-blue-500 to-purple-500 bg-clip-text text-transparent">
    AI
  </span>
</motion.h1>
      <p className="text-gray-400 text-xl max-w-3xl mb-8">
        Resume scoring, personalized roadmaps, mock interviews,
        and productivity tools — all powered by AI.
      </p>

      <div className="flex gap-4">
        <button className="bg-blue-600 px-6 py-3 rounded-xl hover:bg-blue-700">
          Start Free
        </button>

        <button className="border border-gray-700 px-6 py-3 rounded-xl hover:bg-gray-900">
          Live Demo
        </button>
      </div>
    </section>
  );
}