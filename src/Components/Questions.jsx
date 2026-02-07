import React, { useState, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle, XCircle } from 'lucide-react';
import questions from './questions.json';
import Timer from './Timer';

const Questions = ({setIsOver, setScore, score}) => {

    const [currentIndex, setCurrentIndex] = useState(0);
    const [selectedOption, setSelectedOption] = useState(null);
    const [isAnswered, setIsAnswered] = useState(false);
    const [resetTimer, setResetTimer] = useState(0);

    const currentQuestion = questions[currentIndex];

    const handleNextQuestion = useCallback(() => {
        if(currentIndex < questions.length - 1){
            setCurrentIndex(prev => prev + 1);
            setSelectedOption(null);
            setIsAnswered(false);
            setResetTimer(prev => prev + 1);
        } else{
            setIsOver(true);
        }
    }, [currentIndex, setIsOver]);

    const handleOptionClick = (selected) => {
        if (isAnswered) return; // Prevent multiple clicks
        
        setSelectedOption(selected);
        setIsAnswered(true);

        const isCorrect = selected === currentQuestion.answer;

        if(isCorrect){
            setScore(score + 10);
        }

        // Delay to show feedback
        setTimeout(() => {
            handleNextQuestion();
        }, 1000);
    }

    const handleTimeUp = useCallback(() => {
        if (!isAnswered) {
             handleNextQuestion();
        }
    }, [isAnswered, handleNextQuestion]);
    
    // Animation variants
    const containerVariants = {
        hidden: { opacity: 0, x: 20 },
        visible: { opacity: 1, x: 0, transition: { duration: 0.5 } },
        exit: { opacity: 0, x: -20, transition: { duration: 0.3 } }
    };

    return (
    <div className='w-full max-w-lg mx-auto'>
        <Timer onTimeUp={handleTimeUp} resetTrigger={resetTimer} isActive={!isAnswered} />

        {/* Progress Bar */}
        <div className="w-full bg-gray-700 h-2 rounded-full mb-6 overflow-hidden">
            <motion.div 
                className="bg-blue-500 h-full"
                initial={{ width: 0 }}
                animate={{ width: `${((currentIndex + 1) / questions.length) * 100}%` }}
                transition={{ duration: 0.5 }}
            />
        </div>
        
        <div className="flex justify-between items-center mb-4 text-sm text-gray-400">
            <span>Question {currentIndex + 1}/{questions.length}</span>
            <span className="font-semibold text-blue-400">Score: {score}</span>
        </div>

        <AnimatePresence mode='wait'>
            <motion.div
                key={currentIndex}
                variants={containerVariants}
                initial="hidden"
                animate="visible"
                exit="exit"
            >
                <h2 className='text-2xl font-bold mb-8 text-white leading-tight min-h-[80px]'>
                    {currentQuestion.question}
                </h2>

                <div className='flex gap-4 flex-col'>
                {
                    currentQuestion.options.map((option, index) => {
                        const isSelected = selectedOption === option;
                        const isCorrect = option === currentQuestion.answer;
                        
                        let buttonClass = "relative p-4 rounded-xl border-2 text-left transition-all duration-200 flex justify-between items-center bg-white/5 hover:bg-white/10 border-white/10";
                        
                        if (isAnswered) {
                            if (isSelected) {
                                buttonClass = isCorrect 
                                    ? "relative p-4 rounded-xl border-2 text-left bg-green-500/20 border-green-500 flex justify-between items-center" 
                                    : "relative p-4 rounded-xl border-2 text-left bg-red-500/20 border-red-500 flex justify-between items-center";
                            } else if (isCorrect && isAnswered) {
                                // optional: show correct answer if user picked wrong
                                buttonClass = "relative p-4 rounded-xl border-2 text-left bg-green-500/10 border-green-500/50 flex justify-between items-center";
                            }
                        }

                        return (
                            <motion.button 
                                key={option} 
                                onClick={() => handleOptionClick(option)}
                                className={buttonClass}
                                whileHover={!isAnswered ? { scale: 1.02, backgroundColor: "rgba(255,255,255,0.15)" } : {}}
                                whileTap={!isAnswered ? { scale: 0.98 } : {}}
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: index * 0.1 }}
                                disabled={isAnswered}
                            >
                                <span className="font-medium">{option}</span>
                                {isAnswered && isSelected && (
                                    isCorrect ? <CheckCircle className="text-green-500" size={20}/> : <XCircle className="text-red-500" size={20}/>
                                )}
                            </motion.button>
                        )
                    })
                }
                </div>
            </motion.div>
        </AnimatePresence>
    </div>
  )
}

export default Questions