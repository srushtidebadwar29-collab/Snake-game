import React from 'react';
import SnakeGame from './components/SnakeGame';
import MusicPlayer from './components/MusicPlayer';
import { Music, Gamepad2, Zap } from 'lucide-react';

export default function App() {
  return (
    <div className="min-h-screen bg-[#050505] text-white flex flex-col items-center justify-center p-4 relative">
      {/* Background Decorative Elements */}
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-neon-blue/10 blur-[120px] rounded-full" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-neon-purple/10 blur-[120px] rounded-full" />
      
      {/* Header */}
      <header className="mb-12 text-center relative z-10">
        <div className="flex items-center justify-center gap-3 mb-2">
          <Zap className="text-neon-blue animate-pulse" size={24} />
          <h1 className="text-5xl font-black tracking-tighter italic uppercase">
            <span className="text-white">NEON</span>
            <span className="text-neon-blue neon-text-blue"> SNAKE AND BEATS</span>
          </h1>
          <Zap className="text-neon-blue animate-pulse" size={24} />
        </div>
        <p className="text-[10px] text-white/40 uppercase tracking-[0.5em] font-bold">
          Synthwave Snake Experience
        </p>
      </header>

      {/* Main Content */}
      <main className="flex flex-col lg:flex-row items-center justify-center gap-12 relative z-10">
        {/* Left Side - Snake Game */}
        <section className="flex flex-col gap-4">
          <div className="flex items-center gap-2 px-2">
            <Gamepad2 size={16} className="text-neon-blue" />
            <h2 className="text-xs font-bold uppercase tracking-widest text-neon-blue">Game Interface</h2>
          </div>
          <SnakeGame />
        </section>

        {/* Right Side - Music Player */}
        <section className="flex flex-col gap-4">
          <div className="flex items-center gap-2 px-2">
            <Music size={16} className="text-neon-purple" />
            <h2 className="text-xs font-bold uppercase tracking-widest text-neon-purple">Audio Module</h2>
          </div>
          <MusicPlayer />
        </section>
      </main>

      {/* Footer / Status Bar */}
      <footer className="mt-16 w-full max-w-4xl border-t border-white/5 pt-6 flex justify-between items-center text-[10px] text-white/20 font-bold uppercase tracking-widest">
        <div className="flex gap-8">
          <span>System: Online</span>
          <span>Latency: 12ms</span>
        </div>
        <div className="flex gap-4 items-center">
          <div className="w-2 h-2 rounded-full bg-neon-green animate-pulse" />
          <span>Neural Link Active</span>
        </div>
      </footer>

      {/* Scanline Effect Overlay */}
      <div className="pointer-events-none fixed inset-0 z-50 bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.25)_50%),linear-gradient(90deg,rgba(255,0,0,0.06),rgba(0,255,0,0.02),rgba(0,0,255,0.06))] bg-[length:100%_2px,3px_100%]" />
    </div>
  );
}
