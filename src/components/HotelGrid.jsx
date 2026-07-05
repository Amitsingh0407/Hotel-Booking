import HotelCard from './HotelCard';
import Loader from './Loader';
import ErrorState from './ErrorState';
import EmptyState from './EmptyState';
import './HotelGrid.css';

export default function HotelGrid({ hotels, loading, error, onRetry }) {
  if (loading) return <Loader label="Fetching the best stays for you…" />;
  if (error) return <ErrorState message={error} onRetry={onRetry} />;
  if (!hotels || hotels.length === 0) return <EmptyState />;

  return (
    <div className="hotel-grid">
      {hotels.map((hotel, i) => (
        <HotelCard key={hotel.id} hotel={hotel} style={{ animationDelay: `${Math.min(i, 8) * 45}ms` }} />
      ))}
    </div>
  );
}
