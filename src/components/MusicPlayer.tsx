import React, { useState, useRef, useEffect } from 'react';

const TRACKS = [
  {
    id: 1,
    title: 'SYS.OP.1_OVERRIDE',
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3',
  },
  {
    id: 2,
    title: 'MEM_DUMP_0xFA',
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3',
  },
  {
    id: 3,
    title: 'NULL_PTR_EXCEPTION',
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3',
  },
];

export default function MusicPlayer() {
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolume] = useState(0.5);
  const [progress, setProgress] = useState(0);
  
  const audioRef = useRef<HTMLAudioElement>(null);
  const currentTrack = TRACKS[currentTrackIndex];

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = volume;
    }
  }, [volume]);

  useEffect(() => {
    if (isPlaying && audioRef.current) {
      audioRef.current.play().catch(() => {
        setIsPlaying(false);
      });
    } else if (audioRef.current) {
      audioRef.current.pause();
    }
  }, [isPlaying, currentTrackIndex]);

  const togglePlay = () => setIsPlaying(!isPlaying);

  const nextTrack = () => {
    setCurrentTrackIndex((prev) => (prev + 1) % TRACKS.length);
    setIsPlaying(true);
  };

  const prevTrack = () => {
    setCurrentTrackIndex((prev) => (prev - 1 + TRACKS.length) % TRACKS.length);
    setIsPlaying(true);
  };

  const handleTimeUpdate = () => {
    if (audioRef.current) {
      const current = audioRef.current.currentTime;
      const duration = audioRef.current.duration;
      if (duration) {
        setProgress((current / duration) * 100);
      }
    }
  };

  const handleProgressClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (audioRef.current) {
      const bounds = e.currentTarget.getBoundingClientRect();
      const x = e.clientX - bounds.left;
      const percentage = x / bounds.width;
      audioRef.current.currentTime = percentage * audioRef.current.duration;
      setProgress(percentage * 100);
    }
  };

  return (
    <div className="w-full p-6 bg-black brutal-border">
      <audio
        ref={audioRef}
        src={currentTrack.url}
        onTimeUpdate={handleTimeUpdate}
        onEnded={nextTrack}
      />
      
      <div className="mb-6 border-b-2 border-fuchsia-500 pb-2">
        <h2 className="text-fuchsia-500 font-pixel text-sm mb-2">&gt;&gt; AUDIO_SUBSYSTEM</h2>
        <div className="flex items-center justify-between">
          <div className="flex flex-col">
            <span className="text-cyan-400 text-2xl font-sys tracking-widest">
              {currentTrack.title}
            </span>
            <span className="text-gray-500 text-sm">TRK_{currentTrack.id} // ACTIVE</span>
          </div>
          
          <div className="flex items-end gap-1 h-8">
            {[1, 2, 3, 4, 5].map((i) => (
              <div
                key={i}
                className="w-2 bg-cyan-400"
                style={{
                  height: isPlaying ? `${Math.random() * 100}%` : '20%',
                  transition: 'height 0.1s ease',
                }}
              />
            ))}
          </div>
        </div>
      </div>

      <div 
        className="h-4 w-full bg-gray-900 border border-cyan-400 mb-6 cursor-pointer relative"
        onClick={handleProgressClick}
      >
        <div 
          className="h-full bg-fuchsia-500 transition-all duration-75"
          style={{ width: `${progress}%` }}
        />
      </div>

      <div className="flex flex-col gap-4">
        <div className="flex items-center justify-between">
          <button 
            onClick={prevTrack}
            className="px-3 py-1 bg-gray-900 border border-cyan-400 text-cyan-400 hover:bg-cyan-400 hover:text-black transition-colors font-pixel text-xs"
          >
            [PREV]
          </button>
          
          <button 
            onClick={togglePlay}
            className="px-6 py-2 bg-fuchsia-500 text-black font-pixel text-sm hover:bg-cyan-400 transition-colors"
          >
            {isPlaying ? 'HALT_SEQ' : 'PLAY_SEQ'}
          </button>
          
          <button 
            onClick={nextTrack}
            className="px-3 py-1 bg-gray-900 border border-cyan-400 text-cyan-400 hover:bg-cyan-400 hover:text-black transition-colors font-pixel text-xs"
          >
            [NEXT]
          </button>
        </div>

        <div className="flex items-center gap-4 border-t border-gray-800 pt-4">
          <span className="text-fuchsia-500 text-sm">VOL:</span>
          <input
            type="range"
            min="0"
            max="1"
            step="0.01"
            value={volume}
            onChange={(e) => setVolume(parseFloat(e.target.value))}
            className="w-full h-2 bg-gray-900 border border-cyan-400 appearance-none cursor-pointer accent-fuchsia-500"
          />
        </div>
      </div>
    </div>
  );
}
