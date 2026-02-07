import React from "react";
import { motion } from "framer-motion";
import { Trophy, RefreshCcw } from "lucide-react";
import questions from "./questions.json";

const Result = ({ score, handleReset }) => {
  const totalQuestions = questions.length;
  const maxScore = totalQuestions * 10;
  const percentage = (score / maxScore) * 100;

  let message = "";
  let color = "";

  if (percentage >= 80) {
    message = "Excellent!";
    color = "text-green-400";
  } else if (percentage >= 50) {
    message = "Good Job!";
    color = "text-blue-400";
  } else {
    message = "Keep Trying!";
    color = "text-yellow-400";
  }

  return (
    <div className="flex flex-col items-center justify-center p-6 text-center">
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1, rotate: 360 }}
        transition={{ type: "spring", stiffness: 260, damping: 20 }}
        className="mb-6 p-6 bg-white/10 rounded-full border-4 border-yellow-400 shadow-[0_0_30px_rgba(250,204,21,0.3)]"
      >
        <Trophy size={64} className="text-yellow-400" />
      </motion.div>

      <h2 className={`text-4xl font-bold mb-2 ${color} drop-shadow-lg`}>
        {message}
      </h2>
      
      <div className="text-gray-300 text-lg mb-8">
        You scored <span className="text-white font-bold text-2xl">{score}</span> / {maxScore}
      </div>

      <motion.button
        onClick={handleReset}
        className="group relative px-8 py-3 rounded-xl bg-gradient-to-r from-blue-500 to-purple-600 text-white font-bold text-lg shadow-lg hover:shadow-blue-500/50 transition-all"
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
      >
        <span className="flex items-center gap-2">
          <RefreshCcw size={20} className="group-hover:rotate-180 transition-transform duration-500" />
          Play Again
        </span>
      </motion.button>
    </div>
  );
};

export default Result;
