import React, { useState, useRef, useEffect } from 'react';
import { Play, Pause, SkipForward, SkipBack, Volume2, Music } from 'lucide-react';

const PLAYLIST = [
  {
    id: 1,
    title: "Neon Horizon",
    artist: "SynthAI",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3",
    cover: "https://picsum.photos/seed/synth1/400/400"
  },
  {
    id: 2,
    title: "Cyber Pulse",
    artist: "Neural Beats",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3",
    cover: "https://picsum.photos/seed/synth2/400/400"
  },
  {
    id: 3,
    title: "Digital Sunset",
    artist: "Glitch Master",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3",
    cover: "https://picsum.photos/seed/synth3/400/400"
  }
];

export default function MusicPlayer() {
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [volume, setVolume] = useState(0.7);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const currentTrack = PLAYLIST[currentTrackIndex];

  useEffect(() => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.play().catch(() => setIsPlaying(false));
      } else {
        audioRef.current.pause();
      }
    }
  }, [isPlaying, currentTrackIndex]);

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = volume;
    }
  }, [volume]);

  const handleTimeUpdate = () => {
    if (audioRef.current) {
      const p = (audioRef.current.currentTime / audioRef.current.duration) * 100;
      setProgress(p || 0);
    }
  };

  const handleNext = () => {
    setCurrentTrackIndex((prev) => (prev + 1) % PLAYLIST.length);
    setIsPlaying(true);
  };

  const handlePrev = () => {
    setCurrentTrackIndex((prev) => (prev - 1 + PLAYLIST.length) % PLAYLIST.length);
    setIsPlaying(true);
  };

  const togglePlay = () => {
    setIsPlaying(!isPlaying);
  };

  const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (audioRef.current) {
      const newTime = (parseFloat(e.target.value) / 100) * audioRef.current.duration;
      audioRef.current.currentTime = newTime;
      setProgress(parseFloat(e.target.value));
    }
  };

  const formatTime = (time: number) => {
    if (isNaN(time)) return "0:00";
    const mins = Math.floor(time / 60);
    const secs = Math.floor(time % 60);
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="w-80 bg-[#111] rounded-2xl border border-neon-purple/30 p-6 flex flex-col gap-6 shadow-[0_0_50px_rgba(188,19,254,0.1)]">
      <div className="relative group">
        <img 
          src={currentTrack.cover} 
          alt={currentTrack.title}
          className="w-full aspect-square object-cover rounded-xl border border-white/10 group-hover:border-neon-purple/50 transition-colors"
          referrerPolicy="no-referrer"
        />
        <div className={`absolute inset-0 bg-neon-purple/20 rounded-xl mix-blend-overlay ${isPlaying ? 'animate-pulse' : ''}`} />
      </div>

      <div className="flex flex-col gap-1">
        <h3 className="text-xl font-black text-white tracking-tight truncate">{currentTrack.title}</h3>
        <p className="text-neon-purple text-sm font-bold uppercase tracking-widest">{currentTrack.artist}</p>
      </div>

      <div className="flex flex-col gap-2">
        <input 
          type="range" 
          min="0" 
          max="100" 
          step="0.1" 
          value={progress} 
          onChange={handleSeek}
          className="w-full h-1 bg-white/5 rounded-full appearance-none cursor-pointer accent-neon-purple hover:accent-white transition-all"
        />
        <div className="flex justify-between text-[10px] text-white/30 font-bold">
          <span>{audioRef.current ? formatTime(audioRef.current.currentTime) : "0:00"}</span>
          <span>{audioRef.current ? formatTime(audioRef.current.duration) : "0:00"}</span>
        </div>
      </div>

      <div className="flex items-center justify-between">
        <button onClick={handlePrev} className="text-white/50 hover:text-neon-purple transition-colors">
          <SkipBack size={24} />
        </button>
        <button 
          onClick={togglePlay}
          className="w-14 h-14 rounded-full bg-white flex items-center justify-center text-black hover:scale-110 transition-transform shadow-[0_0_20px_rgba(255,255,255,0.3)]"
        >
          {isPlaying ? <Pause size={28} fill="currentColor" /> : <Play size={28} fill="currentColor" className="ml-1" />}
        </button>
        <button onClick={handleNext} className="text-white/50 hover:text-neon-purple transition-colors">
          <SkipForward size={24} />
        </button>
      </div>

      <div className="flex items-center gap-3 pt-2 border-t border-white/5">
        <Volume2 size={16} className={`${volume === 0 ? 'text-white/10' : 'text-white/30'}`} />
        <input 
          type="range" 
          min="0" 
          max="1" 
          step="0.01" 
          value={volume} 
          onChange={(e) => setVolume(parseFloat(e.target.value))}
          className="flex-1 h-1 bg-white/5 rounded-full appearance-none cursor-pointer accent-neon-purple hover:accent-white transition-all"
        />
      </div>

      <audio 
        ref={audioRef}
        src={currentTrack.url}
        onTimeUpdate={handleTimeUpdate}
        onEnded={handleNext}
      />
    </div>
  );
}
