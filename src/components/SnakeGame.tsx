import React, { useState, useEffect, useCallback, useRef } from 'react';

const GRID_SIZE = 20;
const INITIAL_SNAKE = [
  { x: 10, y: 10 },
  { x: 10, y: 11 },
  { x: 10, y: 12 },
];
const INITIAL_DIRECTION = { x: 0, y: -1 };
const BASE_SPEED = 120;

type Point = { x: number; y: number };

export default function SnakeGame() {
  const [snake, setSnake] = useState<Point[]>(INITIAL_SNAKE);
  const [direction, setDirection] = useState<Point>(INITIAL_DIRECTION);
  const [food, setFood] = useState<Point>({ x: 5, y: 5 });
  const [score, setScore] = useState(0);
  const [highScore, setHighScore] = useState(0);
  const [gameOver, setGameOver] = useState(false);
  const [isPaused, setIsPaused] = useState(true);
  const [hasStarted, setHasStarted] = useState(false);
  
  const directionRef = useRef(direction);
  
  const generateFood = useCallback((currentSnake: Point[]) => {
    let newFood: Point;
    let isOccupied = true;
    while (isOccupied) {
      newFood = {
        x: Math.floor(Math.random() * GRID_SIZE),
        y: Math.floor(Math.random() * GRID_SIZE),
      };
      // eslint-disable-next-line no-loop-func
      isOccupied = currentSnake.some(segment => segment.x === newFood.x && segment.y === newFood.y);
    }
    return newFood!;
  }, []);

  const resetGame = () => {
    setSnake(INITIAL_SNAKE);
    setDirection(INITIAL_DIRECTION);
    directionRef.current = INITIAL_DIRECTION;
    setScore(0);
    setGameOver(false);
    setFood(generateFood(INITIAL_SNAKE));
    setIsPaused(false);
    setHasStarted(true);
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', ' '].includes(e.key)) {
        e.preventDefault();
      }

      if (e.key === ' ' && hasStarted) {
        setIsPaused(p => !p);
        return;
      }

      if (isPaused || gameOver) return;

      const currentDir = directionRef.current;
      
      switch (e.key) {
        case 'ArrowUp':
        case 'w':
        case 'W':
          if (currentDir.y !== 1) directionRef.current = { x: 0, y: -1 };
          break;
        case 'ArrowDown':
        case 's':
        case 'S':
          if (currentDir.y !== -1) directionRef.current = { x: 0, y: 1 };
          break;
        case 'ArrowLeft':
        case 'a':
        case 'A':
          if (currentDir.x !== 1) directionRef.current = { x: -1, y: 0 };
          break;
        case 'ArrowRight':
        case 'd':
        case 'D':
          if (currentDir.x !== -1) directionRef.current = { x: 1, y: 0 };
          break;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isPaused, gameOver, hasStarted]);

  useEffect(() => {
    if (isPaused || gameOver) return;

    const moveSnake = () => {
      setSnake(prevSnake => {
        const head = prevSnake[0];
        const currentDir = directionRef.current;
        const newHead = {
          x: head.x + currentDir.x,
          y: head.y + currentDir.y,
        };

        if (
          newHead.x < 0 ||
          newHead.x >= GRID_SIZE ||
          newHead.y < 0 ||
          newHead.y >= GRID_SIZE
        ) {
          setGameOver(true);
          setHighScore(prev => Math.max(prev, score));
          return prevSnake;
        }

        if (prevSnake.some(segment => segment.x === newHead.x && segment.y === newHead.y)) {
          setGameOver(true);
          setHighScore(prev => Math.max(prev, score));
          return prevSnake;
        }

        const newSnake = [newHead, ...prevSnake];

        if (newHead.x === food.x && newHead.y === food.y) {
          setScore(s => s + 10);
          setFood(generateFood(newSnake));
        } else {
          newSnake.pop();
        }

        setDirection(currentDir);
        return newSnake;
      });
    };

    const currentSpeed = Math.max(40, BASE_SPEED - Math.floor(score / 50) * 10);
    const intervalId = setInterval(moveSnake, currentSpeed);

    return () => clearInterval(intervalId);
  }, [isPaused, gameOver, food, score, generateFood]);

  return (
    <div className="flex flex-col items-center w-full max-w-md">
      <div className="flex items-center justify-between w-full mb-6 px-4 py-3 bg-black brutal-border">
        <div className="flex flex-col">
          <span className="text-fuchsia-500 text-sm tracking-widest">&gt;&gt; DATA_YIELD</span>
          <span className="text-3xl font-pixel text-cyan-400 mt-1">
            {score.toString().padStart(4, '0')}
          </span>
        </div>
        <div className="flex flex-col items-end">
          <span className="text-fuchsia-500 text-sm tracking-widest">&gt;&gt; MAX_CAPACITY</span>
          <span className="text-3xl font-pixel text-cyan-400 mt-1">
            {highScore.toString().padStart(4, '0')}
          </span>
        </div>
      </div>

      <div className="relative p-1 bg-black brutal-border w-full aspect-square">
        <div 
          className="grid w-full h-full bg-[#0a0a0a]"
          style={{ 
            gridTemplateColumns: `repeat(${GRID_SIZE}, minmax(0, 1fr))`,
            gridTemplateRows: `repeat(${GRID_SIZE}, minmax(0, 1fr))`
          }}
        >
          {Array.from({ length: GRID_SIZE * GRID_SIZE }).map((_, i) => {
            const x = i % GRID_SIZE;
            const y = Math.floor(i / GRID_SIZE);
            
            const isSnakeHead = snake[0].x === x && snake[0].y === y;
            const isSnakeBody = snake.some((segment, idx) => idx !== 0 && segment.x === x && segment.y === y);
            const isFood = food.x === x && food.y === y;

            return (
              <div
                key={i}
                className={`w-full h-full border-[1px] border-[#111] ${
                  isSnakeHead 
                    ? 'bg-cyan-400 z-10' 
                    : isSnakeBody 
                      ? 'bg-cyan-700' 
                      : isFood 
                        ? 'bg-fuchsia-500 animate-pulse' 
                        : ''
                }`}
              />
            );
          })}
        </div>

        {(!hasStarted || gameOver || isPaused) && (
          <div className="absolute inset-0 z-20 flex items-center justify-center bg-black/80 backdrop-blur-sm">
            <div className="flex flex-col items-center p-8 bg-black brutal-border-alt text-center screen-tear">
              {!hasStarted ? (
                <>
                  <h2 className="text-2xl font-pixel text-fuchsia-500 mb-4">AWAITING_INPUT</h2>
                  <button 
                    onClick={resetGame}
                    className="px-6 py-3 bg-cyan-400 text-black font-pixel text-sm hover:bg-fuchsia-500 hover:text-white transition-colors"
                  >
                    [ INITIATE_SEQUENCE ]
                  </button>
                </>
              ) : gameOver ? (
                <>
                  <h2 className="text-2xl font-pixel text-fuchsia-500 mb-2 glitch-text" data-text="SYSTEM_FAILURE">SYSTEM_FAILURE</h2>
                  <p className="text-cyan-400 mb-6 text-xl">ERR_CODE: {score}</p>
                  <button 
                    onClick={resetGame}
                    className="px-6 py-3 bg-cyan-400 text-black font-pixel text-sm hover:bg-fuchsia-500 hover:text-white transition-colors"
                  >
                    [ REBOOT_SYSTEM ]
                  </button>
                </>
              ) : isPaused ? (
                <>
                  <h2 className="text-2xl font-pixel text-cyan-400 mb-6">SYSTEM_HALT</h2>
                  <button 
                    onClick={() => setIsPaused(false)}
                    className="px-6 py-3 bg-fuchsia-500 text-black font-pixel text-sm hover:bg-cyan-400 transition-colors"
                  >
                    [ RESUME_EXECUTION ]
                  </button>
                </>
              ) : null}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
