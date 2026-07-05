import { useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import PageTransition from '../components/PageTransition';
import FilterBar from '../components/FilterBar';
import HotelGrid from '../components/HotelGrid';
import Pagination from '../components/Pagination';
import useHotels from '../hooks/useHotels';
import useDebounce from '../hooks/useDebounce';
import { PAGE_SIZE } from '../utils/constants';
import './Hotels.css';

export default function Hotels() {
  const [searchParams, setSearchParams] = useSearchParams();

  const page = Math.max(1, Number(searchParams.get('page')) || 1);

  const filters = useMemo(
    () => ({
      search: searchParams.get('search') || '',
      location: searchParams.get('location') || '',
      min_price: searchParams.get('min_price') || '',
      max_price: searchParams.get('max_price') || '',
      min_rating: searchParams.get('min_rating') || '',
      max_rating: searchParams.get('max_rating') || '',
      order_by: searchParams.get('order_by') || '',
    }),
    [searchParams]
  );

  // Debounce the whole filter object slightly so rapid slider drags don't
  // hammer the API with a request per pixel.
  const debouncedFilters = useDebounce(filters, 350);

  const apiParams = useMemo(
    () => ({
      ...debouncedFilters,
      limit: PAGE_SIZE,
      skip: (page - 1) * PAGE_SIZE,
    }),
    [debouncedFilters, page]
  );

  const { hotels, count, loading, error, refetch } = useHotels(apiParams);

  const pageCount = Math.max(1, Math.ceil(count / PAGE_SIZE));

  function updateFilters(patch) {
    const next = new URLSearchParams(searchParams);
    Object.entries(patch).forEach(([key, value]) => {
      if (value === '' || value === undefined || value === null) {
        next.delete(key);
      } else {
        next.set(key, value);
      }
    });
    next.delete('page'); // any filter change resets pagination
    setSearchParams(next);
  }

  function handleReset() {
    setSearchParams({});
  }

  function handlePageChange(nextPage) {
    const next = new URLSearchParams(searchParams);
    next.set('page', String(nextPage));
    setSearchParams(next);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  return (
    <PageTransition>
      <div className="hotels-page container section">
        <div className="section-heading hotels-page__heading">
          <span className="section-heading__eyebrow">Explore</span>
          <h2>All Hotels</h2>
          <p>Browse every hotel live from the API — filter by city, price and rating.</p>
        </div>

        <FilterBar
          filters={filters}
          onChange={updateFilters}
          onReset={handleReset}
          resultCount={loading ? undefined : count}
        />

        <HotelGrid hotels={hotels} loading={loading} error={error} onRetry={refetch} />

        {!loading && !error && (
          <Pagination page={page} pageCount={pageCount} onPageChange={handlePageChange} />
        )}
      </div>
    </PageTransition>
  );
}
