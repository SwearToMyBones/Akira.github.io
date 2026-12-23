import { ListMusic, Pause, Play, X } from 'lucide-react';

export default function Playlist({ tracks, currentIndex, playing, lang, onSelect }) {
  const label = lang === 'CN' ? '播放列表' : 'Playlist';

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
    <div data-playlist className="group/playlist">
      <button
        type="button"
        popoverTarget="bgm-playlist"
        aria-label={label}
        title={label}
        className="-mx-1.5 grid size-8 place-items-center opacity-80 transition-colors hover:text-end-yellow group-has-[:popover-open]/playlist:text-end-yellow group-has-[:popover-open]/playlist:opacity-100"
      >
        <ListMusic size={18} />
      </button>

      <section
        id="bgm-playlist"
        popover="auto"
        aria-label={label}
        onToggle={(event) => {
          if (event.newState === 'open') event.currentTarget.querySelector('[aria-current]')?.focus();
        }}
        className="fixed inset-auto top-16 right-3 md:right-16 m-0 p-0 w-[368px] max-w-[calc(100vw-1.5rem)] border border-black/15 dark:border-white/15 bg-neutral-50 dark:bg-end-dark text-end-dark dark:text-neutral-200 shadow-2xl [font-family:'JetBrains_Mono',Consolas,monospace]"
      >
        <div className="flex items-center gap-3 h-11 px-4 border-b border-black/10 dark:border-white/10">
          <span aria-hidden="true" className="h-3 w-4 -skew-x-[25deg] border-x-[3px] border-end-yellow bg-end-yellow bg-clip-content px-0.5" />
          <h2 className="font-sans font-extrabold tracking-wider uppercase">{label}</h2>
          <span className="opacity-60 text-[11px]">{String(tracks.length).padStart(2, '0')}</span>
          <button
            type="button"
            popoverTarget="bgm-playlist"
            popoverTargetAction="hide"
            aria-label={lang === 'CN' ? '关闭歌单' : 'Close playlist'}
            className="ml-auto -mr-2 grid size-8 place-items-center opacity-60 hover:opacity-100"
          >
            <X size={16} />
          </button>
        </div>
        <div onKeyDown={navigate} className="max-h-[calc(100dvh-8rem)] overflow-y-auto overscroll-contain py-1">
          {tracks.map((track, index) => {
            const active = index === currentIndex;
            return (
              <button
                key={track.src}
                type="button"
                popoverTarget="bgm-playlist"
                popoverTargetAction="hide"
                aria-current={active || undefined}
                onClick={() => onSelect(index)}
                className={`group flex w-full min-h-11 md:min-h-10 items-center gap-3 py-2 pr-4 pl-[13px] border-l-[3px] text-left transition-colors focus-visible:outline focus-visible:-outline-offset-2 focus-visible:outline-end-yellow ${
                  active
                    ? 'border-end-yellow bg-end-yellow/20 dark:bg-end-yellow/10 dark:text-end-yellow font-bold'
                    : 'border-transparent hover:bg-black/5 dark:hover:bg-white/5'
                }`}
              >
                <span aria-hidden="true" className={`text-[11px] ${active ? '' : 'opacity-60'}`}>
                  {String(index + 1).padStart(2, '0')}
                </span>
                <span className="flex-1 font-sans text-[13px] leading-5">
                  {track.title}
                  {track.artist && <span className="inline-block text-xs font-normal opacity-75">・{track.artist}</span>}
                </span>
                {active && playing ? (
                  <span aria-hidden="true" className="flex items-end gap-0.5 h-3 w-3.5">
                    {[6, 12, 8, 10].map((height, i) => (
                      <span key={height} className="w-0.5 origin-bottom bg-current motion-safe:animate-[equalizer_0.55s_ease-in-out_infinite_alternate]"
                        style={{ height, animationDelay: `${-i * 0.3}s` }} />
                    ))}
                  </span>
                ) : active ? (
                  <Pause size={14} fill="currentColor" aria-label={lang === 'CN' ? '已暂停' : 'Paused'} />
                ) : (
                  <Play size={14} fill="currentColor" className="invisible group-hover:visible group-focus-visible:visible" />
                )}
              </button>
            );
          })}
        </div>
      </section>
    </div>
  );
}
