import React, { useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import { FloatingHearts } from './components/FloatingHearts';
import { NameInput } from './components/NameInput';
import { GreetingPage } from './components/GreetingPage';
import { AudioPlayer } from './components/AudioPlayer';
import { getGreetingByName, GreetingData } from './data/greetings';
export function App() {
  const [greetingData, setGreetingData] = useState<GreetingData | null>(null);
  const handleNameSubmit = (name: string) => {
    const data = getGreetingByName(name);
    setGreetingData(data);
  };
  const handleBack = () => {
    setGreetingData(null);
  };
  return (
    <main className="min-h-screen w-full bg-gradient-dynamic flex items-center justify-center overflow-x-hidden relative">
      <FloatingHearts />
      <AudioPlayer src="/audio/Aiyeu_1.mp3" />

      <AnimatePresence mode="wait">
        {!greetingData ?
        <NameInput key="input" onSubmit={handleNameSubmit} /> :

        <GreetingPage
          key="greeting"
          data={greetingData}
          onBack={handleBack} />

        }
      </AnimatePresence>
    </main>);

}