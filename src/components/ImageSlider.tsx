import React, { lazy } from 'react';
import { motion } from 'framer-motion';
interface ImageSliderProps {
  images: string[];
}
export function ImageSlider({ images }: ImageSliderProps) {
  // Duplicate images to create a seamless infinite loop
  const duplicatedImages = [...images, ...images, ...images];
  return (
    <div className="w-full overflow-hidden py-8 relative">
      {/* Film roll top/bottom decorations */}
      <div className="absolute top-0 left-0 right-0 h-4 bg-gray-900/10 z-10 flex justify-around items-center px-2 backdrop-blur-sm">
        {Array.from({
          length: 30
        }).map((_, i) =>
        <div
          key={`top-${i}`}
          className="w-2 h-2 bg-white/80 rounded-sm">
        </div>
        )}
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-4 bg-gray-900/10 z-10 flex justify-around items-center px-2 backdrop-blur-sm">
        {Array.from({
          length: 30
        }).map((_, i) =>
        <div
          key={`bottom-${i}`}
          className="w-2 h-2 bg-white/80 rounded-sm">
        </div>
        )}
      </div>

      <div className="flex items-center">
        <motion.div
          className="flex gap-4 px-4"
          animate={{
            x: ['0%', '-33.33%']
          }}
          transition={{
            ease: 'linear',
            duration: images.length * 3,
            repeat: Infinity
          }}>

          {duplicatedImages.map((src, index) =>
          <div
            key={index}
            className="relative flex-shrink-0 w-64 h-80 md:w-72 md:h-96 rounded-xl overflow-hidden shadow-xl border-4 border-white/80 group">

              <img
              src={src}
              alt={`Gallery image ${index}`}
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              loading="lazy" />

              <div className="absolute inset-0 bg-gradient-to-t from-pink-500/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            </div>
          )}
        </motion.div>
      </div>
    </div>);

}