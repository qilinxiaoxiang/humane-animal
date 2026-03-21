import { Link } from 'react-router-dom';
import { GuideEntry } from '../types';

type HomePageProps = {
  entries: GuideEntry[];
};

export function HomePage({ entries }: HomePageProps) {
  return (
    <main className="page">
      <section className="plain-card compact-header">
        <h1>Volunteer Guide</h1>
        <p className="lead-copy">Pick the task you are about to do.</p>
      </section>

      <div className="entry-list">
        {entries.map((entry) => (
          <Link key={entry.id} className={`entry-card accent-left-${entry.accent}`} to={`/guide/${entry.id}`}>
            <h3>{entry.title}</h3>
            <p>{entry.description}</p>
          </Link>
        ))}
      </div>
    </main>
  );
}
