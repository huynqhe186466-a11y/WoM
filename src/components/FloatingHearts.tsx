import React, { useEffect, useState } from 'react';
interface Heart {
  id: number;
  left: string;
  animationDuration: string;
  animationDelay: string;
  scale: number;
  color: string;
}
const colors = ['#ff7eb3', '#ff758c', '#ff9a9e', '#fecfef', '#a18cd1'];
export function FloatingHearts() {
  const [hearts, setHearts] = useState<Heart[]>([]);
  useEffect(() => {
    const generateHearts = () => {
      const newHearts: Heart[] = [];
      for (const i of Array(15).keys()) {
        newHearts.push({
          id: i,
          left: `${Math.random() * 100}vw`,
          animationDuration: `${Math.random() * 10 + 10}s`,
          animationDelay: `${Math.random() * 5}s`,
          scale: Math.random() * 0.5 + 0.5,
          color: colors[Math.floor(Math.random() * colors.length)]
        });
      }
      setHearts(newHearts);
    };
    generateHearts();
  }, []);
  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      {hearts.map((heart) =>
      <div
        key={heart.id}
        className="absolute bottom-[-50px]"
        style={{
          left: heart.left,
          animation: `float ${heart.animationDuration} linear ${heart.animationDelay} infinite`,
          transform: `scale(${heart.scale})`
        }}>

          <div
          className="heart-shape"
          style={{
            backgroundColor: heart.color,
            opacity: 0.6
          }} />

          {/* Injecting styles for pseudo-elements isn't straightforward inline,
               so we use a wrapper and rely on the CSS class for the shape,
               but we can use a simpler SVG heart for better dynamic coloring */}
          <svg
          viewBox="0 0 32 29.6"
          width="24"
          height="24"
          style={{
            fill: heart.color,
            opacity: 0.6,
            transform: 'scale(1.5)'
          }}
          className="drop-shadow-sm">

            <path
            d="M23.6,0c-3.4,0-6.3,2.7-7.6,5.6C14.7,2.7,11.8,0,8.4,0C3.8,0,0,3.8,0,8.4c0,9.4,9.5,11.9,16,21.2
            c6.1-9.3,16-12.1,16-21.2C32,3.8,28.2,0,23.6,0z" />


          </svg>
        </div>
      )}
    </div>);

}