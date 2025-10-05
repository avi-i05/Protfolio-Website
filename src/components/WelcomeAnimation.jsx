import { useState, useEffect } from 'react';
import { GreetingBot } from './GreetingBot';

export function WelcomeAnimation({ onComplete }) {
  const [phase, setPhase] = useState(0);

  useEffect(() => {
    const timer1 = setTimeout(() => setPhase(1), 500);
    const timer2 = setTimeout(() => setPhase(2), 1500);
    const timer3 = setTimeout(() => setPhase(3), 2500);
    const timer4 = setTimeout(() => onComplete(), 3500);

    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
      clearTimeout(timer3);
      clearTimeout(timer4);
    };
  }, [onComplete]);

  return (
    <>
      {/* 3D Greeting Bot */}
      <GreetingBot />
      
      <div className="fixed inset-0 z-50 bg-background/90 backdrop-blur-sm flex items-center justify-center overflow-hidden">
      {/* Background particles */}
      <div className="absolute inset-0">
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className={`absolute w-2 h-2 bg-primary rounded-full opacity-20 transition-all duration-2000 ${
              phase >= 1 ? 'animate-pulse' : ''
            }`}
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 2}s`,
            }}
          />
        ))}
      </div>

      {/* Main content */}
      <div className="text-center space-y-8 relative z-10">
        {/* Logo/Initial */}
        <div
          className={`w-24 h-24 mx-auto bg-primary rounded-full flex items-center justify-center transition-all duration-1000 ${
            phase >= 1 ? 'scale-100 opacity-100' : 'scale-50 opacity-0'
          }`}
        >
          <span className="text-primary-foreground text-3xl font-bold">AR</span>
        </div>

        {/* Welcome text */}
        <div
          className={`transition-all duration-1000 delay-300 ${
            phase >= 2 ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <h1 className="heading-lg text-gradient-minimal mb-4">Welcome</h1>
          <p className="text-text-secondary text-lg">
            to my digital portfolio
          </p>
        </div>

        {/* Loading indicator */}
        <div
          className={`w-32 h-1 bg-muted rounded-full mx-auto overflow-hidden transition-all duration-500 delay-1000 ${
            phase >= 3 ? 'opacity-100' : 'opacity-0'
          }`}
        >
          <div className="h-full bg-primary rounded-full animate-[loading_1s_ease-in-out]" />
        </div>
      </div>

      {/* Exit animation overlay */}
      <div
        className={`absolute inset-0 bg-background transition-all duration-1000 ${
          phase >= 3 ? 'opacity-100 scale-110' : 'opacity-0 scale-100'
        }`}
      />
      </div>
    </>
  );
}
