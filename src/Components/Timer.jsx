import React, { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { Clock } from 'lucide-react'

const Timer = ({ onTimeUp, resetTrigger, isActive = true }) => {

    const [leftTime, setLeftTime] = useState(5);
    const totalTime = 5;

    useEffect(() => {
        setLeftTime(5);
    }, [resetTrigger]);

    // left time logic 
    useEffect(() => {
        if(isActive && leftTime > 0){
            const timerId = setTimeout(() => {
                setLeftTime(leftTime - 1);
            }, 1000);
            
            return () => clearTimeout(timerId);          
        } else if(leftTime === 0 && isActive){
            onTimeUp();
        }
    }, [leftTime, onTimeUp, isActive]);

    const progress = (leftTime / totalTime) * 100;
    
    // Determine color based on time left
    const getColor = () => {
        if (progress > 60) return "bg-green-500";
        if (progress > 30) return "bg-yellow-500";
        return "bg-red-500";
    };

    return (
        <div className="w-full mb-8">
            <div className="flex justify-between items-center mb-2 text-gray-300 text-sm font-medium">
                <div className="flex items-center gap-2">
                    <Clock size={16} />
                    <span>Time Remaining</span>
                </div>
                <span>{leftTime}s</span>
            </div>
            
            <div className="h-4 w-full bg-gray-700/50 rounded-full overflow-hidden backdrop-blur-sm border border-white/5">
                <motion.div 
                    className={`h-full ${getColor()} shadow-[0_0_10px_rgba(0,0,0,0.3)]`}
                    initial={{ width: "100%" }}
                    animate={{ width: `${progress}%` }}
                    transition={{ ease: "linear", duration: 1 }}
                />
            </div>
        </div>
    )
}

export default Timer