import { useState, useEffect } from 'react';
import { fetchMovies, ENDPOINTS } from '../constants/api';

const FILTER_MAP = {
  popular: ENDPOINTS.popular,
  top_rated: ENDPOINTS.topRated,
  upcoming: ENDPOINTS.upcoming,
  now_playing: ENDPOINTS.nowPlaying,
};

export function useMovies(filter) {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    fetchMovies(FILTER_MAP[filter], { page: 1 })
      .then((data) => { if (!cancelled) setMovies(data.results || []); })
      .catch(() => { if (!cancelled) setMovies([]); })
      .finally(() => { if (!cancelled) setLoading(false); });
    return () => { cancelled = true; };
  }, [filter]);

  return { movies, loading };
}

export function useSearch(query) {
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!query.trim()) { setResults([]); return; }
    let cancelled = false;
    setLoading(true);
    const timer = setTimeout(() => {
      fetchMovies(ENDPOINTS.search, { query, page: 1 })
        .then((data) => { if (!cancelled) setResults(data.results || []); })
        .catch(() => { if (!cancelled) setResults([]); })
        .finally(() => { if (!cancelled) setLoading(false); });
    }, 400);
    return () => { cancelled = true; clearTimeout(timer); };
  }, [query]);

  return { results, loading };
}