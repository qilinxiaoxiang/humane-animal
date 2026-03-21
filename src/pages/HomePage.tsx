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

      <section className="plain-card">
        <div className="section-heading">
          <h2>Start Here</h2>
        </div>
        <div className="quick-paths">
          {entries.map((entry) => (
            <Link key={entry.id} className="path-card" to={`/guide/${entry.id}`}>
              <span className="path-title">{entry.title}</span>
              <span className="path-description">{entry.description}</span>
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
}
