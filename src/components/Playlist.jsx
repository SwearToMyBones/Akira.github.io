import { useEffect, useRef, useState } from 'react';
import { ListMusic, Pause, Play, Repeat, Repeat1, SkipBack, SkipForward, X } from 'lucide-react';
import './Playlist.css';

const pad = n => String(n).padStart(2, '0');
const time = seconds => `${Math.floor(seconds / 60)}:${pad(Math.floor(seconds % 60))}`;

function Cassette({ number }) {
  return (
    <svg className="tape" viewBox="0 0 160 102" fill="none" aria-hidden="true">
      <rect x="1" y="1" width="158" height="100" rx="7" fill="#101011" stroke="#676767" />
      <rect x="6" y="6" width="148" height="74" rx="4" fill="#ffc107" />
      <path fill="#f4f0dc" d="M6 28h148v36H6z" />
      <path stroke="#252324" strokeWidth="2" d="M6 33h148M6 58h148M6 62h148" />
      <path stroke="#191919" strokeWidth="4" d="M105 22l6-12m1 12 6-12m1 12 6-12" />
      <text x="13" y="21" fontSize="13" fontWeight="900" letterSpacing="1" fill="#121212">LEBLANC</text>
      <text x="147" y="21" textAnchor="end" fontSize="12" fontWeight="bold" fill="#121212">{number}</text>
      <rect x="23" y="29" width="114" height="34" rx="17" fill="#171719" stroke="#908b77" />
      <rect x="56" y="36" width="48" height="20" rx="3" fill="#68635a" />
      <path fill="#272425" d="M57 37h17q4 9 0 18H57zm46 0H91q-4 9 0 18h12z" />
      <path stroke="#f6e9c6" d="M65 42v5m5-5v3m5-3v3m5-3v5m5-5v3m5-3v3m5-3v5" />
      {[40, 120].map(x => (
        <g key={x} transform={`translate(${x} 46)`}>
          <circle r="12" fill="#29292b" stroke="#555" />
          <g className="tape-reel">
            <circle r="8" stroke="#f9f4e2" strokeWidth="3" />
            <circle r="5.6" stroke="#f9f4e2" strokeWidth="3" strokeDasharray="2.4 3.464" />
          </g>
        </g>
      ))}
      <path stroke="#171719" d="M13 70h134M13 73h134" />
      <path fill="#27272a" stroke="#575757" d="M25 101l7-17h96l7 17z" />
      {[44, 62, 98, 116].map(x => <circle key={x} cx={x} cy="94" r="4" stroke="#525252" fill="#111" />)}
      {[10, 150].map(x => <circle key={x} cx={x} cy="92" r="2.5" fill="#868686" />)}
    </svg>
  );
}

function Timeline({ audioRef, label, open }) {
  const [position, setPosition] = useState(0);
  const [duration, setDuration] = useState(0);

  useEffect(() => {
    if (!open) return;
    const audio = audioRef.current;
    function update() {
      setPosition(audio.currentTime);
      setDuration(Number.isFinite(audio.duration) ? audio.duration : 0);
    }
    update();
    audio.addEventListener('timeupdate', update);
    audio.addEventListener('durationchange', update);
    return () => {
      audio.removeEventListener('timeupdate', update);
      audio.removeEventListener('durationchange', update);
    };
  }, [audioRef, open]);

  return (
    <div className="tape-timeline">
      <span>{time(position)}</span>
      <input
        type="range" min="0" max={duration} step="0.1" disabled={!duration}
        aria-label={label} aria-valuetext={time(position)} value={position}
        style={{ '--progress': `${duration ? 100 * position / duration : 0}%` }}
        onChange={event => {
          const seconds = event.target.valueAsNumber;
          audioRef.current.currentTime = seconds;
          setPosition(seconds);
        }}
      />
      <span>{duration ? time(duration) : '--:--'}</span>
    </div>
  );
}

export default function Playlist({
  tracks, currentIndex, playing, lang, audioRef, onSelect,
  onPlayPause, onPrevious, onNext, repeatOne, onRepeat,
}) {
  const [open, setOpen] = useState(false);
  const currentRow = useRef(null);
  const song = tracks[currentIndex];
  const cn = lang === 'CN';
  const label = cn ? '播放列表' : 'Playlist';
  const status = playing ? (cn ? '正在播放' : 'Now playing') : (cn ? '已暂停' : 'Paused');
  const repeat = repeatOne ? (cn ? '单曲循环' : 'Repeat one') : (cn ? '列表循环' : 'Repeat all');
  const RepeatIcon = repeatOne ? Repeat1 : Repeat;

  useEffect(() => {
    if (open) currentRow.current?.scrollIntoView({ block: 'nearest' });
  }, [open, currentIndex]);

  function navigate(event) {
    const rows = Array.from(event.currentTarget.children);
    const index = rows.indexOf(event.target);
    const next = {
      ArrowUp: (index + rows.length - 1) % rows.length,
      ArrowDown: (index + 1) % rows.length,
      Home: 0,
      End: rows.length - 1,
    }[event.key];
    if (next !== undefined) {
      event.preventDefault();
      rows[next].focus();
    }
  }

  return (
    <div data-playlist>
      <button type="button" popoverTarget="bgm-playlist" aria-label={label} title={label} className="playlist-trigger">
        <ListMusic size={18} />
      </button>
      <section
        id="bgm-playlist" popover="auto" aria-label={label}
        data-playing={playing}
        onToggle={event => {
          const expanded = event.newState === 'open';
          setOpen(expanded);
          if (expanded) currentRow.current?.focus({ preventScroll: true });
        }}
      >
        <div className="tape-deck">
          <div className="tape-info">
            <Cassette number={pad(currentIndex + 1)} />
            <div className="tape-caption" aria-live="polite">
              <span className="tape-status">{status}</span>
              <h3>{song.title}</h3>
              {song.artist && <span className="tape-artist">{song.artist}</span>}
            </div>
          </div>
          <button
            type="button" popoverTarget="bgm-playlist" popoverTargetAction="hide"
            aria-label={cn ? '关闭歌单' : 'Close playlist'} className="playlist-close"
          >
            <X size={16} />
          </button>
          <Timeline key={song.src} open={open} audioRef={audioRef} label={cn ? '播放进度' : 'Seek'} />
          <div className="tape-controls">
            <button type="button" onClick={onPrevious} aria-label={cn ? '上一首' : 'Previous'}>
              <SkipBack size={16} fill="currentColor" />
            </button>
            <button type="button" className="tape-play" onClick={onPlayPause}
              aria-label={playing ? (cn ? '暂停' : 'Pause') : (cn ? '播放' : 'Play')}>
              {playing ? <Pause size={16} fill="currentColor" /> : <Play size={16} fill="currentColor" />}
            </button>
            <button type="button" onClick={onNext} aria-label={cn ? '下一首' : 'Next'}>
              <SkipForward size={16} fill="currentColor" />
            </button>
          </div>
        </div>
        <div className="track-heading">
          <h2>{label}</h2>
          <span>{pad(tracks.length)}</span>
          <button type="button" className="repeat-mode" onClick={onRepeat}
            title={repeatOne ? (cn ? '切换到列表循环' : 'Repeat all') : (cn ? '切换到单曲循环' : 'Repeat one')}>
            <RepeatIcon size={15} />{repeat}
          </button>
        </div>
        <div className="track-list" onKeyDown={navigate}>
          {tracks.map((track, index) => {
            const active = index === currentIndex;
            return (
              <button
                key={track.src} ref={active ? currentRow : null} type="button"
                title={track.artist ? `${track.title} · ${track.artist}` : undefined}
                popoverTarget="bgm-playlist" popoverTargetAction="hide"
                aria-current={active || undefined}
                onClick={() => onSelect(index)}
              >
                <span className="track-number" aria-hidden="true">
                  {active && playing ? <span className="track-meter"><i /><i /><i /><i /></span> : pad(index + 1)}
                </span>
                <span className="track-title">{track.title}</span>
                <span className="track-length">{time(track.seconds)}</span>
              </button>
            );
          })}
        </div>
      </section>
    </div>
  );
}
