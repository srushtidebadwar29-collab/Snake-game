import React, { useState, useEffect, useCallback, useRef } from 'react';
import { Trophy, Play, RotateCcw } from 'lucide-react';

const GRID_SIZE = 20;
const INITIAL_SNAKE = [{ x: 10, y: 10 }];
const INITIAL_DIRECTION = { x: 0, y: -1 };
const SPEED = 90;

export default function SnakeGame() {
  const [snake, setSnake] = useState(INITIAL_SNAKE);
  const [trail, setTrail] = useState<{ x: number, y: number, id: number }[]>([]);
  const [food, setFood] = useState({ x: 5, y: 5 });
  const [direction, setDirection] = useState(INITIAL_DIRECTION);
  const [isGameOver, setIsGameOver] = useState(false);
  const [score, setScore] = useState(0);
  const [highScore, setHighScore] = useState(0);
  const [isPaused, setIsPaused] = useState(true);
  
  const gameLoopRef = useRef<NodeJS.Timeout | null>(null);

  const generateFood = useCallback(() => {
    let newFood;
    while (true) {
      newFood = {
        x: Math.floor(Math.random() * GRID_SIZE),
        y: Math.floor(Math.random() * GRID_SIZE),
      };
      // Check if food is on snake
      const isOnSnake = snake.some(segment => segment.x === newFood.x && segment.y === newFood.y);
      if (!isOnSnake) break;
    }
    return newFood;
  }, [snake]);

  const resetGame = () => {
    setSnake(INITIAL_SNAKE);
    setTrail([]);
    setDirection(INITIAL_DIRECTION);
    setScore(0);
    setIsGameOver(false);
    setIsPaused(false);
    setFood(generateFood());
  };

  const moveSnake = useCallback(() => {
    if (isPaused || isGameOver) return;

    setSnake(prevSnake => {
      const head = prevSnake[0];
      const newHead = {
        x: head.x + direction.x,
        y: head.y + direction.y,
      };

      // Check wall collision
      if (newHead.x < 0 || newHead.x >= GRID_SIZE || newHead.y < 0 || newHead.y >= GRID_SIZE) {
        setIsGameOver(true);
        if (score > highScore) setHighScore(score);
        return prevSnake;
      }

      // Check collision with self
      if (prevSnake.some(segment => segment.x === newHead.x && segment.y === newHead.y)) {
        setIsGameOver(true);
        if (score > highScore) setHighScore(score);
        return prevSnake;
      }

      const newSnake = [newHead, ...prevSnake];

      // Check food collision
      if (newHead.x === food.x && newHead.y === food.y) {
        setScore(s => s + 10);
        setFood(generateFood());
      } else {
        const removed = newSnake.pop();
        if (removed) {
          setTrail(prev => [...prev, { ...removed, id: Date.now() }].slice(-15));
        }
      }

      return newSnake;
    });
  }, [direction, food, isGameOver, isPaused, score, highScore, generateFood]);

  useEffect(() => {
    const timer = setInterval(() => {
      setTrail(prev => prev.filter(t => Date.now() - t.id < 400));
    }, 100);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const handleKeyPress = (e: KeyboardEvent) => {
      switch (e.key) {
        case 'ArrowUp':
          if (direction.y === 0) setDirection({ x: 0, y: -1 });
          break;
        case 'ArrowDown':
          if (direction.y === 0) setDirection({ x: 0, y: 1 });
          break;
        case 'ArrowLeft':
          if (direction.x === 0) setDirection({ x: -1, y: 0 });
          break;
        case 'ArrowRight':
          if (direction.x === 0) setDirection({ x: 1, y: 0 });
          break;
        case ' ':
          setIsPaused(p => !p);
          break;
      }
    };

    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
  }, [direction]);

  useEffect(() => {
    gameLoopRef.current = setInterval(moveSnake, SPEED);
    return () => {
      if (gameLoopRef.current) clearInterval(gameLoopRef.current);
    };
  }, [moveSnake]);

  return (
    <div className="flex flex-col items-center gap-6 p-8 bg-[#111] rounded-2xl border border-neon-blue/30 shadow-[0_0_50px_rgba(0,242,255,0.1)]">
      <div className="flex justify-between w-full items-center px-4">
        <div className="flex items-center gap-2">
          <Trophy className="text-neon-pink w-5 h-5" />
          <span className="text-neon-pink font-bold text-xl">{score}</span>
        </div>
        <div className="text-xs text-neon-blue/60 uppercase tracking-widest">
          High Score: {highScore}
        </div>
      </div>

      <div 
        className="relative bg-black border-2 border-neon-blue/50 rounded-lg overflow-hidden"
        style={{ 
          width: GRID_SIZE * 20, 
          height: GRID_SIZE * 20,
          display: 'grid',
          gridTemplateColumns: `repeat(${GRID_SIZE}, 1fr)`,
          gridTemplateRows: `repeat(${GRID_SIZE}, 1fr)`
        }}
      >
        {/* Render Grid Lines */}
        <div className="absolute inset-0 grid grid-cols-20 grid-rows-20 pointer-events-none opacity-10">
          {Array.from({ length: GRID_SIZE * GRID_SIZE }).map((_, i) => (
            <div key={i} className="border-[0.5px] border-neon-blue/20" />
          ))}
        </div>

        {/* Render Trail */}
        {trail.map((t) => (
          <div
            key={t.id}
            className="absolute bg-neon-blue/20 rounded-sm animate-trail-fade"
            style={{
              width: '20px',
              height: '20px',
              left: `${t.x * 20}px`,
              top: `${t.y * 20}px`,
            }}
          />
        ))}

        {/* Render Snake */}
        {snake.map((segment, i) => (
          <div
            key={i}
            className={`absolute rounded-sm transition-all duration-150 ${i === 0 ? 'bg-neon-blue z-10 shadow-[0_0_10px_#00f2ff]' : 'bg-neon-blue/60'}`}
            style={{
              width: '20px',
              height: '20px',
              left: `${segment.x * 20}px`,
              top: `${segment.y * 20}px`,
            }}
          />
        ))}

        {/* Render Food */}
        <div
          className="absolute bg-neon-pink rounded-full shadow-[0_0_15px_#ff00ff] animate-pulse"
          style={{
            width: '16px',
            height: '16px',
            left: `${food.x * 20 + 2}px`,
            top: `${food.y * 20 + 2}px`,
          }}
        />

        {/* Overlays */}
        {(isGameOver || isPaused) && (
          <div className="absolute inset-0 bg-black/80 backdrop-blur-sm flex flex-col items-center justify-center z-20">
            {isGameOver ? (
              <>
                <h2 className="text-4xl font-black text-neon-pink mb-4 tracking-tighter italic">GAME OVER</h2>
                <button 
                  onClick={resetGame}
                  className="flex items-center gap-2 px-6 py-3 bg-neon-pink text-black font-bold rounded-full hover:scale-105 transition-transform"
                >
                  <RotateCcw size={20} /> TRY AGAIN
                </button>
              </>
            ) : (
              <>
                <h2 className="text-4xl font-black text-neon-blue mb-4 tracking-tighter italic">PAUSED</h2>
                <button 
                  onClick={() => setIsPaused(false)}
                  className="flex items-center gap-2 px-6 py-3 bg-neon-blue text-black font-bold rounded-full hover:scale-105 transition-transform"
                >
                  <Play size={20} /> RESUME
                </button>
                <p className="mt-4 text-xs text-white/40 uppercase tracking-widest">Press Space to Start</p>
              </>
            )}
          </div>
        )}
      </div>

      <div className="text-[10px] text-white/30 uppercase tracking-[0.3em] font-bold">
        Use Arrow Keys to Navigate
      </div>
    </div>
  );
}
