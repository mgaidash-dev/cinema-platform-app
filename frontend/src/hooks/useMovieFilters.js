import { useState } from "react";


export function useMovieFilters(movies) {

    const [activeFilter, setActiveFilter] = useState('now-showing');

    const filteredMovies = movies.filter((movie)=> {
        if (activeFilter === 'all') return true;
        return movie.status === activeFilter;
    });

    return {
        activeFilter,
        setActiveFilter,
        filteredMovies
    }
} 
