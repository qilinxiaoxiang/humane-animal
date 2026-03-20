import { useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { findReferenceDoc } from '../data/content';

export function ReferencePage() {
  const { docId } = useParams();
  const doc = findReferenceDoc(docId);
  const [query, setQuery] = useState('');

  const sections = useMemo(() => {
    if (!doc) return [];
    if (!query.trim()) return doc.sections;
    const lowered = query.toLowerCase();
    return doc.sections.filter(
      (section) =>
        section.title.toLowerCase().includes(lowered) ||
        section.summary.toLowerCase().includes(lowered) ||
        section.bullets.some((bullet) => bullet.toLowerCase().includes(lowered)),
    );
  }, [doc, query]);

  if (!doc) {
    return (
      <main className="page">
        <section className="plain-card">
          <h1>Reference not found</h1>
          <Link to="/">Return home</Link>
        </section>
      </main>
    );
  }

  return (
    <main className="page">
      <section className={`plain-card accent-border-${doc.accent}`}>
        <Link className="back-link" to="/">
          ← All entries
        </Link>
        <p className="eyebrow">{doc.shortTitle}</p>
        <h1>{doc.title}</h1>
        <p className="lead-copy">{doc.description}</p>
        <p className="source-note">Source PDF: {doc.sourceDoc}</p>
      </section>

      <section className="plain-card">
        <div className="section-heading">
          <h2>Search This Reference</h2>
          <p>Use a quick keyword like “shift”, “RVS”, “new admits”, or “altricial”.</p>
        </div>
        <label className="selector-field">
          <span>Keyword</span>
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search sections"
            type="search"
          />
        </label>
      </section>

      <section className="section-block">
        <div className="reference-list">
          {sections.map((section) => (
            <article className="reference-card" key={section.id}>
              <h3>{section.title}</h3>
              <p>{section.summary}</p>
              <ul>
                {section.bullets.map((bullet) => (
                  <li key={bullet}>{bullet}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
