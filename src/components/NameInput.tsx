import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { SparklesIcon, ArrowRightIcon } from 'lucide-react';
interface NameInputProps {
  onSubmit: (name: string) => void;
}
export function NameInput({ onSubmit }: NameInputProps) {
  const [name, setName] = useState('');
  const [isFocused, setIsFocused] = useState(false);
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (name.trim()) {
      onSubmit(name);
    }
  };
  return (
    <motion.div
      initial={{
        opacity: 0,
        y: 20
      }}
      animate={{
        opacity: 1,
        y: 0
      }}
      exit={{
        opacity: 0,
        scale: 0.95
      }}
      transition={{
        duration: 0.5,
        ease: 'easeOut'
      }}
      className="relative z-10 w-full max-w-md mx-auto px-4">

      <div className="glass-card rounded-3xl p-8 md:p-10 text-center relative overflow-hidden">
        {/* Decorative elements */}
        <div className="absolute top-[-20px] right-[-20px] w-24 h-24 bg-pink-300 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-pulse"></div>
        <div
          className="absolute bottom-[-20px] left-[-20px] w-24 h-24 bg-purple-300 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-pulse"
          style={{
            animationDelay: '1s'
          }}>
        </div>

        <motion.div
          initial={{
            scale: 0
          }}
          animate={{
            scale: 1
          }}
          transition={{
            delay: 0.2,
            type: 'spring',
            stiffness: 200
          }}
          className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gradient-to-tr from-pink-400 to-purple-400 text-white mb-6 shadow-lg shadow-pink-200">

          <SparklesIcon className="w-8 h-8" />
        </motion.div>

        <h1 className="text-3xl md:text-4xl font-bold mb-2 text-gray-800">
          Hello there!{' '}
          <span className="inline-block animate-bounce origin-bottom">👋</span>
        </h1>
        <p className="text-gray-600 mb-8 font-medium">
          Nhập tên của bạn để nhận một điều bất ngờ nhé!
        </p>

        <form onSubmit={handleSubmit} className="relative">
          <div
            className={`relative transition-all duration-300 ${isFocused ? 'transform scale-105' : ''}`}>

            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              onFocus={() => setIsFocused(true)}
              onBlur={() => setIsFocused(false)}
              placeholder="Nhập tên của bạn..."
              className="w-full px-6 py-4 rounded-2xl bg-white/60 border-2 border-pink-200 focus:border-pink-400 focus:ring-4 focus:ring-pink-100 outline-none text-lg text-gray-700 placeholder-gray-400 transition-all shadow-inner"
              required />

          </div>

          <motion.button
            whileHover={{
              scale: 1.05
            }}
            whileTap={{
              scale: 0.95
            }}
            type="submit"
            disabled={!name.trim()}
            className="mt-6 w-full group relative flex items-center justify-center gap-2 bg-gradient-to-r from-pink-500 to-purple-500 text-white px-8 py-4 rounded-2xl font-bold text-lg shadow-lg shadow-pink-300/50 disabled:opacity-50 disabled:cursor-not-allowed overflow-hidden">

            <span className="relative z-10 flex items-center gap-2">
              Xem lời chúc
              <ArrowRightIcon className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </span>
            {/* Button hover effect */}
            <div className="absolute inset-0 bg-gradient-to-r from-purple-500 to-pink-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
          </motion.button>
        </form>
      </div>
    </motion.div>);

}