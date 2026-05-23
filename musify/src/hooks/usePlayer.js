import { useState, useEffect, useRef, useCallback } from "react";
import { SONGS } from "../data/songs";

export function usePlayer() {
  const [songs]    = useState(SONGS);
  const [active,   setActive]   = useState(SONGS[0]);
  const [playing,  setPlaying]  = useState(false);
  const [progress, setProgress] = useState(0);
  const [volume,   setVolume]   = useState(72);
  const [shuffle,  setShuffle]  = useState(false);
  const [repeat,   setRepeat]   = useState(0); // 0=off 1=all 2=one
  const tick = useRef(null);

  useEffect(() => {
    clearInterval(tick.current);
    if (playing) {
      tick.current = setInterval(() => {
        setProgress(p => {
          if (p >= 100) {
            handleNext();
            return 0;
          }
          return p + (100 / active.dur) * 0.5;
        });
      }, 500);
    }
    return () => clearInterval(tick.current);
  }, [playing, active]);

  const play = useCallback((song) => {
    if (active?.id === song.id) {
      setPlaying(p => !p);
    } else {
      setActive(song);
      setProgress(0);
      setPlaying(true);
    }
  }, [active]);

  const handleNext = useCallback(() => {
    const i = songs.findIndex(s => s.id === active?.id);
    const next = shuffle
      ? songs[Math.floor(Math.random() * songs.length)]
      : songs[(i + 1) % songs.length];
    setActive(next);
    setProgress(0);
    setPlaying(true);
  }, [songs, active, shuffle]);

  const handlePrev = useCallback(() => {
    const i = songs.findIndex(s => s.id === active?.id);
    const prev = songs[(i - 1 + songs.length) % songs.length];
    setActive(prev);
    setProgress(0);
    setPlaying(true);
  }, [songs, active]);

  const toggleShuffle = () => setShuffle(s => !s);
  const toggleRepeat  = () => setRepeat(r => (r + 1) % 3);
  const togglePlay    = () => setPlaying(p => !p);

  return {
    songs, active, playing, progress, volume, shuffle, repeat,
    play, handleNext, handlePrev,
    togglePlay, toggleShuffle, toggleRepeat,
    setProgress, setVolume,
  };
}
