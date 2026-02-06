import React from 'react';
import FloatingHearts from './components/FloatingHearts';
import MusicToggle from './components/MusicToggle';
import Hero from './components/Hero';
import ValentineSection from './components/ValentineSection';
import LoveLetterGenerator from './components/LoveLetterGenerator';
import LoveQuiz from './components/LoveQuiz';
import CountdownTimer from './components/CountdownTimer';
import QuoteSection from './components/QuoteSection';

function App() {
  return (
    <div className="min-h-screen relative selection:bg-romantic-200">
      <FloatingHearts />
      <MusicToggle />
      
      <main className="relative z-10 max-w-6xl mx-auto">
        <Hero />
        
        <div className="space-y-12 pb-20">
          <ValentineSection />
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 px-4">
            <LoveLetterGenerator />
            <LoveQuiz />
          </div>
          
          <CountdownTimer />
          <QuoteSection />
        </div>
      </main>

      <footer className="relative z-10 py-10 text-center text-romantic-400 font-medium border-t border-romantic-100 bg-white/20 backdrop-blur-sm">
        <p>Made with ❤️ for Valentine's Day 2026</p>
      </footer>
    </div>
  );
}

export default App;
