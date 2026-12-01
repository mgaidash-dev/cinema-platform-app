function MovieFilters({ activeFilter, onFilterChange, totalCount }) {
  const filters = [
    { id: 'now-showing', label: 'Now Showing' },
    { id: 'coming-soon', label: 'Coming Soon' },
    { id: 'all', label: `Alle (${totalCount})` },
  ];

  return (
    <div className="mt-4 flex flex-wrap justify-end gap-2">
      {filters.map((filter) => {
        const isActive = activeFilter === filter.id;

        return (
          <button
            key={filter.id}
            type="button"
            onClick={() => onFilterChange(filter.id)}
            className={
              isActive
                ? 'rounded-lg bg-amber-400 px-4 py-2 text-sm font-semibold text-zinc-950 transition-colors cursor-pointer'
                : 'rounded-lg bg-zinc-900 border border-zinc-800 px-4 py-2 text-sm text-zinc-300 hover:border-zinc-700 hover:text-white transition-colors cursor-pointer'
            }
          >
            {filter.label}
          </button>
        );
      })}
    </div>
  );
}

export default MovieFilters;