import { forwardRef } from "react";


const SelectedShowtimeBanner = forwardRef(function SelectedShowtimeBanner(
  { selectedShowtime, onClear },
  ref
) {
  if (!selectedShowtime) return null;

  return (
    <div
      ref={ref}
      className="scroll-mt-6 mb-8 flex flex-wrap items-center justify-between gap-4 rounded-xl bg-zinc-900 border border-amber-400/40 px-5 py-4"
    >
      <div>
        <span className="text-xs font-semibold uppercase tracking-wider text-amber-400">
          Ausgewählte Vorstellung
        </span>
        <p className="mt-1 text-base font-semibold text-white">
          {selectedShowtime.movie.title} — {selectedShowtime.time} Uhr (
          {selectedShowtime.movie.format})
        </p>
      </div>

      <button
        type="button"
        onClick={onClear}
        className="rounded-lg bg-zinc-800 px-3.5 py-1.5 text-sm text-zinc-300 hover:bg-zinc-700 hover:text-white transition-colors cursor-pointer"
      >
        Auswahl löschen
      </button>
    </div>
  );
});

export default SelectedShowtimeBanner;