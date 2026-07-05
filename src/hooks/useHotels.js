import { useEffect, useRef, useState, useCallback } from 'react';
import { fetchHotels } from '../services/hotelApi';

/**
 * Fetches hotels from the API whenever `params` changes.
 * Exposes { hotels, count, returned, loading, error, refetch }.
 */
export default function useHotels(params) {
  const [hotels, setHotels] = useState([]);
  const [count, setCount] = useState(0);
  const [returned, setReturned] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Guards against setting state from a stale, superseded request.
  const requestIdRef = useRef(0);

  const load = useCallback(async () => {
    const requestId = ++requestIdRef.current;
    setLoading(true);
    setError(null);
    try {
      const result = await fetchHotels(params);
      if (requestIdRef.current !== requestId) return; // stale response, ignore
      setHotels(result.hotels);
      setCount(result.count);
      setReturned(result.returned);
    } catch (err) {
      if (requestIdRef.current !== requestId) return;
      setError(
        err?.message === 'Network Error'
          ? 'Unable to reach the hotel service. Please check your connection and try again.'
          : 'Something went wrong while fetching hotels. Please try again.'
      );
      setHotels([]);
      setCount(0);
      setReturned(0);
    } finally {
      if (requestIdRef.current === requestId) setLoading(false);
    }
    // Deliberately depends on a stable string key derived from params
    // rather than the params object reference, since callers pass a new
    // object literal on every render.
  }, [JSON.stringify(params)]);

  useEffect(() => {
    load();
  }, [load]);

  return { hotels, count, returned, loading, error, refetch: load };
}
