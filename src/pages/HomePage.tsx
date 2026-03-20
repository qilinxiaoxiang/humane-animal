import { Link } from 'react-router-dom';
import { GuideEntry, ReferenceDoc } from '../types';

type HomePageProps = {
  entries: Array<GuideEntry | ReferenceDoc>;
};

export function HomePage({ entries }: HomePageProps) {
  const workflowEntries = entries.filter((entry) => entry.type === 'workflow');
  const referenceEntries = entries.filter((entry) => entry.type === 'reference');

  return (
    <main className="page page-home">
      <section className="hero-card">
        <p className="eyebrow">Humane Animal Rescue</p>
        <h1>Volunteer Guide</h1>
        <p className="hero-copy">
          Mobile-first care steps built from your nursery manuals. Pick an entry, choose the
          animal or task, and move through one clear step at a time.
        </p>
        <div className="hero-pills">
          <span>Phone ready</span>
          <span>Step-by-step cards</span>
          <span>PDF-sourced warnings</span>
        </div>
      </section>

      <section className="section-block">
        <div className="section-heading">
          <h2>Interactive Guides</h2>
          <p>Use these when you need an action path, not just a reference sheet.</p>
        </div>
        <div className="card-grid">
          {workflowEntries.map((entry) => (
            <Link key={entry.id} className={`entry-card accent-${entry.accent}`} to={`/guide/${entry.id}`}>
              <div className="entry-topline">
                <span className="entry-icon">{entry.icon}</span>
                <span className="entry-tag">Workflow</span>
              </div>
              <h3>{entry.title}</h3>
              <p>{entry.description}</p>
              <div className="entry-meta">
                <span>{entry.sourceDocs.length} source file{entry.sourceDocs.length > 1 ? 's' : ''}</span>
                <span>Open guide</span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="section-block">
        <div className="section-heading">
          <h2>Reference Docs</h2>
          <p>These keep supporting policy and training material nearby without forcing them into a workflow.</p>
        </div>
        <div className="card-grid compact-grid">
          {referenceEntries.map((entry) => (
            <Link
              key={entry.id}
              className={`entry-card compact accent-${entry.accent}`}
              to={`/reference/${entry.id}`}
            >
              <div className="entry-topline">
                <span className="entry-icon">{entry.icon}</span>
                <span className="entry-tag">Reference</span>
              </div>
              <h3>{entry.title}</h3>
              <p>{entry.description}</p>
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
}
