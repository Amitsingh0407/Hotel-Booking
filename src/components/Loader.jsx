import './Loader.css';

export default function Loader({ label = 'Loading…', fullPage = false }) {
  return (
    <div className={`loader ${fullPage ? 'loader--full-page' : ''}`} role="status" aria-live="polite">
      <div className="loader__spinner">
        <span />
        <span />
        <span />
      </div>
      <p className="loader__label">{label}</p>
    </div>
  );
}
