import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { HeartIcon, ArrowLeftIcon } from 'lucide-react';
import { GreetingData } from '../data/greetings';
import { ImageSlider } from './ImageSlider';
import confetti from 'canvas-confetti';
interface GreetingPageProps {
  data: GreetingData;
  onBack: () => void;
}
export function GreetingPage({ data, onBack }: GreetingPageProps) {
  useEffect(() => {
    // Fire confetti when the page loads
    const duration = 3 * 1000;
    const animationEnd = Date.now() + duration;
    const defaults = {
      startVelocity: 30,
      spread: 360,
      ticks: 60,
      zIndex: 0
    };
    const randomInRange = (min: number, max: number) =>
    Math.random() * (max - min) + min;
    const interval: any = setInterval(function () {
      const timeLeft = animationEnd - Date.now();
      if (timeLeft <= 0) {
        return clearInterval(interval);
      }
      const particleCount = 50 * (timeLeft / duration);
      confetti({
        ...defaults,
        particleCount,
        origin: {
          x: randomInRange(0.1, 0.3),
          y: Math.random() - 0.2
        },
        colors: ['#ff7eb3', '#ff758c', '#ffffff', '#a18cd1']
      });
      confetti({
        ...defaults,
        particleCount,
        origin: {
          x: randomInRange(0.7, 0.9),
          y: Math.random() - 0.2
        },
        colors: ['#ff7eb3', '#ff758c', '#ffffff', '#a18cd1']
      });
    }, 250);
    return () => clearInterval(interval);
  }, []);
  return (
    <motion.div
      initial={{
        opacity: 0,
        scale: 0.9
      }}
      animate={{
        opacity: 1,
        scale: 1
      }}
      exit={{
        opacity: 0,
        scale: 1.1
      }}
      transition={{
        duration: 0.6,
        type: 'spring',
        bounce: 0.4
      }}
      className="relative z-10 w-full max-w-5xl mx-auto px-4 py-8 flex flex-col items-center">

      <button
        onClick={onBack}
        className="self-start mb-6 flex items-center gap-2 text-pink-600 hover:text-pink-800 transition-colors font-medium bg-white/50 px-4 py-2 rounded-full backdrop-blur-sm">

        <ArrowLeftIcon className="w-4 h-4" />
        Quay lại
      </button>

      <div className="glass-card rounded-[2.5rem] p-8 md:p-12 w-full text-center relative overflow-hidden mb-12">
        {/* Decorative corner blobs */}
        <div className="absolute -top-24 -left-24 w-48 h-48 bg-pink-400 rounded-full mix-blend-multiply filter blur-2xl opacity-50"></div>
        <div className="absolute -bottom-24 -right-24 w-48 h-48 bg-purple-400 rounded-full mix-blend-multiply filter blur-2xl opacity-50"></div>

        <motion.div
          initial={{
            y: 20,
            opacity: 0
          }}
          animate={{
            y: 0,
            opacity: 1
          }}
          transition={{
            delay: 0.3
          }}
          className="relative z-10">

          <div className="flex justify-center mb-6">
            <motion.div
              animate={{
                scale: [1, 1.2, 1],
                rotate: [0, 10, -10, 0]
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                repeatType: 'reverse'
              }}
              className="bg-gradient-to-br from-pink-400 to-red-400 p-4 rounded-full shadow-lg shadow-pink-300/50 text-white">

              <HeartIcon className="w-10 h-10 fill-current" />
            </motion.div>
          </div>

          <h2 className="text-xl md:text-2xl font-bold text-pink-500 tracking-wider uppercase mb-2">
            Chúc mừng ngày 8/3
          </h2>

          <h1 className="text-4xl md:text-6xl font-extrabold mb-8 text-gray-800">
            Gửi <span className="text-gradient">{data.name}</span>! ✨
          </h1>

          <div className="max-w-2xl mx-auto bg-white/60 rounded-2xl p-6 md:p-8 shadow-inner border border-white/80">
            <p className="text-lg md:text-xl text-gray-700 leading-relaxed font-medium">
              "{data.message}"
            </p>
          </div>
        </motion.div>
      </div>

      {/* Gallery Section */}
      <motion.div
        initial={{
          y: 40,
          opacity: 0
        }}
        animate={{
          y: 0,
          opacity: 1
        }}
        transition={{
          delay: 0.6
        }}
        className="w-full">

        <div className="text-center mb-6">
          <h3 className="text-2xl font-bold text-gray-800 inline-flex items-center gap-2">
            <HeartIcon className="w-6 h-6 text-pink-500 fill-pink-500" />
            Kỷ niệm đáng yêu
            <HeartIcon className="w-6 h-6 text-pink-500 fill-pink-500" />
          </h3>
        </div>

        <div className="glass-card rounded-3xl p-4 md:p-6 overflow-hidden">
          <ImageSlider images={data.images} />
        </div>
      </motion.div>
    </motion.div>);

}