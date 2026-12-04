import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import { createScore } from './score';
import { site } from '../config/site';
import { readStorage, writeStorage } from '../lib/storage';

const AudioCtx = createContext(null);

export function AudioProvider({ children }) {
  const scoreRef = useRef(null);
  const [started, setStarted] = useState(false);
  const [supported, setSupported] = useState(true);
  const [muted, setMuted] = useState(() => readStorage('ff:muted', false));
  const [volume, setVolumeState] = useState(() => readStorage('ff:volume', 0.6));

  const ensureScore = useCallback(() => {
    if (scoreRef.current) return scoreRef.current;
    try {
      scoreRef.current = createScore({ src: site.music.src });
      if (!scoreRef.current) setSupported(false);
    } catch (err) {
      console.warn('[FAVEZYFLIX] Audio unavailable:', err);
      setSupported(false);
    }
    return scoreRef.current;
  }, []);

  /** Must be called from a user gesture (browser autoplay rules). */
  const start = useCallback(
    ({ withSwell = true } = {}) => {
      const score = ensureScore();
      if (!score) return;
      if (withSwell && !muted) score.swell();
      score.start();
      score.setVolume(muted ? 0 : volume);
      setStarted(true);
    },
    [ensureScore, muted, volume],
  );

  // keep the engine in sync with UI state
  useEffect(() => {
    scoreRef.current?.setVolume(muted ? 0 : volume);
    writeStorage('ff:volume', volume);
    writeStorage('ff:muted', muted);
  }, [muted, volume]);

  // pause audio processing while the tab is hidden
  useEffect(() => {
    const onVis = () => {
      if (!scoreRef.current) return;
      if (document.hidden) scoreRef.current.suspend();
      else scoreRef.current.resume();
    };
    document.addEventListener('visibilitychange', onVis);
    return () => document.removeEventListener('visibilitychange', onVis);
  }, []);

  useEffect(() => () => scoreRef.current?.destroy(), []);

  const toggleMute = useCallback(() => {
    // first interaction may come from the toggle itself
    if (!started) {
      setMuted(false);
      const score = ensureScore();
      if (score) {
        score.start();
        score.setVolume(volume);
        setStarted(true);
      }
      return;
    }
    setMuted((m) => !m);
  }, [started, ensureScore, volume]);

  const setVolume = useCallback(
    (v) => {
      setVolumeState(v);
      if (v > 0 && muted) setMuted(false);
      if (!started) start({ withSwell: false });
    },
    [muted, started, start],
  );

  const value = useMemo(
    () => ({ started, supported, muted, volume, start, toggleMute, setVolume }),
    [started, supported, muted, volume, start, toggleMute, setVolume],
  );

  return <AudioCtx.Provider value={value}>{children}</AudioCtx.Provider>;
}

export function useAudio() {
  const ctx = useContext(AudioCtx);
  if (!ctx) throw new Error('useAudio must be used inside <AudioProvider>');
  return ctx;
}
