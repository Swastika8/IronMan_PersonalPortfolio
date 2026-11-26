import { Link } from 'react-router-dom';
import { Orbit, ArrowLeft } from 'lucide-react';
import { useMetadata } from '../hooks/useMetadata';
export default function NotFound() {
  useMetadata('Page not found', 'This part of the universe has not been mapped.');
  return (
    <section className="section not-found">
      <Orbit size={80} strokeWidth={0.6} />
      <p className="eyebrow">404 / UNCHARTED TERRITORY</p>
      <h1>
        This orbit
        <br />
        <em>doesn’t exist.</em>
      </h1>
      <p>There is plenty to explore back in the mapped part of the universe.</p>
      <Link to="/" className="button button-gold">
        <ArrowLeft size={16} />
        Back to the beginning
      </Link>
    </section>
  );
}
