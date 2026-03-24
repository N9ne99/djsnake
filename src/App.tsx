/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import SnakeGame from './components/SnakeGame';
import MusicPlayer from './components/MusicPlayer';

export default function App() {
  return (
    <div className="min-h-screen bg-[#050505] text-cyan-400 font-sys overflow-hidden relative flex flex-col items-center justify-center p-4">
      <div className="static-noise" />
      <div className="scanlines" />
      
      <header className="z-10 mb-10 flex flex-col items-center screen-tear">
        <h1 className="text-3xl md:text-5xl font-pixel glitch-text mb-4" data-text="SYS.CORE.SNAKE">
          SYS.CORE.SNAKE
        </h1>
        <p className="text-fuchsia-500 tracking-[0.3em] text-xl bg-black px-2 border border-fuchsia-500">
          [ STATUS: ONLINE ]
        </p>
      </header>

      <main className="z-10 flex flex-col lg:flex-row items-start justify-center gap-12 w-full max-w-6xl">
        <div className="flex-1 flex justify-center w-full">
          <SnakeGame />
        </div>

        <div className="w-full lg:w-96 flex flex-col gap-8">
          <MusicPlayer />
          
          <div className="p-6 bg-black brutal-border-alt text-lg">
            <p className="mb-4 text-fuchsia-500 font-pixel text-sm">&gt;&gt; INPUT_VECTORS:</p>
            <ul className="space-y-2 ml-4 list-square text-cyan-400">
              <li>[W,A,S,D] / [ARROWS] : OVERRIDE_DIRECTION</li>
              <li>[SPACE] : EXECUTE_HALT</li>
              <li>OBJECTIVE : CONSUME_DATA_PACKETS</li>
              <li>WARNING : AVOID_SELF_INTERSECTION</li>
            </ul>
          </div>
        </div>
      </main>
    </div>
  );
}
