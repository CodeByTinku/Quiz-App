import './App.css'
import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import Questions from './Components/Questions'
import Result from './Components/Result';

function App() {
  
  const [isOver, setIsOver] = useState(false);
  const [score, setScore] = useState(0);

  return (
    <div className="glass p-8 rounded-2xl shadow-2xl max-w-2xl w-full mx-auto relative overflow-hidden">
      {/* Background Decor */}
      <div className="absolute -top-20 -left-20 w-60 h-60 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob"></div>
      <div className="absolute -bottom-20 -right-20 w-60 h-60 bg-blue-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-2000"></div>

      <h1 className="text-4xl font-bold mb-6 relative z-10">Quiz Master</h1>
      
      {/* Timer moved inside Questions component */}

      <div className="relative z-10 min-h-[300px]">
        <AnimatePresence mode="wait">
          {
            !isOver ? (
              <motion.div
                key="questions"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
              >
                <Questions setIsOver={setIsOver} setScore={setScore} score={score}/>
              </motion.div>
            ):
            (
              <motion.div
                key="result"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5 }}
              >
                <Result score={score} handleReset={() => { setIsOver(false); setScore(0); }} />
              </motion.div>
            )
          }
        </AnimatePresence>
      </div>
    </div>
  )
}

export default App
