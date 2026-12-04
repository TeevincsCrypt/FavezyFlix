import { Volume1, Volume2, VolumeX } from 'lucide-react';
import { useAudio } from '../../audio/AudioProvider';
import { cn } from '../../lib/utils';

export default function AudioControls({ className, alwaysShowSlider = false }) {
  const { muted, volume, toggleMute, setVolume, supported, started } = useAudio();
  if (!supported) return null;

  const silent = muted || volume === 0 || !started;
  const Icon = silent ? VolumeX : volume < 0.5 ? Volume1 : Volume2;
  const pct = Math.round((muted ? 0 : volume) * 100);

  return (
    <div className={cn('group/audio flex items-center gap-2', className)}>
      <button
        type="button"
        onClick={toggleMute}
        aria-label={silent ? 'Turn music on' : 'Mute music'}
        aria-pressed={!silent}
        className="relative grid h-10 w-10 place-items-center rounded-full border border-white/15 bg-black/30 text-white backdrop-blur transition hover:border-gold/60 hover:text-gold-light"
      >
        <Icon className="h-[18px] w-[18px]" />
        {!silent && (
          <span aria-hidden="true" className="absolute -top-0.5 -right-0.5 flex h-2.5 w-2.5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-gold opacity-60" />
            <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-gold" />
          </span>
        )}
      </button>
      <label
        className={cn(
          'flex items-center overflow-hidden transition-all duration-500',
          alwaysShowSlider ? 'w-36' : 'w-0 opacity-0 group-hover/audio:w-28 group-hover/audio:opacity-100 group-focus-within/audio:w-28 group-focus-within/audio:opacity-100',
        )}
      >
        <span className="sr-only">Music volume</span>
        <input
          type="range"
          min="0"
          max="100"
          step="1"
          value={pct}
          onChange={(e) => setVolume(Number(e.target.value) / 100)}
          className="ff-range w-full"
          style={{ '--fill': `${pct}%` }}
          aria-valuetext={`${pct}%`}
        />
      </label>
    </div>
  );
}
