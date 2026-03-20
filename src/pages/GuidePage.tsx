import { Link, useNavigate, useSearchParams, useParams } from 'react-router-dom';
import {
  findGuideEntry,
  findMatchingWorkflows,
  getFirstWorkflowForEntry,
  getSelectionKey,
  referenceDocs,
} from '../data/content';
import { SelectorKey } from '../types';

const selectorKeys: SelectorKey[] = [
  'speciesGroup',
  'ageStage',
  'taskVariant',
  'specialTrainingRequired',
];

export function GuidePage() {
  const { entryId } = useParams();
  const entry = findGuideEntry(entryId);
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  if (!entry) {
    return (
      <main className="page">
        <section className="plain-card">
          <h1>Guide not found</h1>
          <Link to="/">Return home</Link>
        </section>
      </main>
    );
  }

  const selection = selectorKeys.reduce((acc, key) => {
    const value = searchParams.get(key);
    if (value) acc[key] = value;
    return acc;
  }, {} as Partial<Record<SelectorKey, string>>);

  const defaults = entry.selectors.reduce((acc, selector) => {
    if (selection[selector.key]) {
      acc[selector.key] = selection[selector.key];
      return acc;
    }
    acc[selector.key] = selector.options[0]?.value;
    return acc;
  }, {} as Partial<Record<SelectorKey, string>>);

  const matches = findMatchingWorkflows(entry, defaults);
  const selectedWorkflow = matches[0] ?? getFirstWorkflowForEntry(entry);
  const relatedDocs = referenceDocs.filter((doc) => entry.relatedReferenceIds.includes(doc.id));
  const selectionSummary = getSelectionKey(defaults);

  const handleStart = () => {
    const params = new URLSearchParams();
    Object.entries(defaults).forEach(([key, value]) => {
      if (value) params.set(key, value);
    });
    params.set('workflowId', selectedWorkflow.id);
    navigate(`/guide/${entry.id}/step/1?${params.toString()}`);
  };

  return (
    <main className="page">
      <section className={`plain-card accent-border-${entry.accent}`}>
        <Link className="back-link" to="/">
          ← All entries
        </Link>
        <p className="eyebrow">{entry.shortTitle}</p>
        <h1>{entry.title}</h1>
        <p className="lead-copy">{entry.description}</p>
        <div className="badge-row">
          {entry.quickNotes.map((note) => (
            <span key={note} className="note-badge">
              {note}
            </span>
          ))}
        </div>
        {entry.trainingNote ? <p className="training-note">{entry.trainingNote}</p> : null}
      </section>

      <section className="plain-card">
        <div className="section-heading">
          <h2>Choose Your Path</h2>
          <p>Your selection controls which step-by-step workflow opens.</p>
        </div>
        <div className="selector-grid">
          {entry.selectors.map((selector) => (
            <label className="selector-field" key={selector.key}>
              <span>{selector.label}</span>
              <select
                value={defaults[selector.key] ?? ''}
                onChange={(event) => {
                  const next = new URLSearchParams(searchParams);
                  next.set(selector.key, event.target.value);
                  navigate(`/guide/${entry.id}?${next.toString()}`);
                }}
              >
                {selector.options.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
              <small>{selector.helper}</small>
            </label>
          ))}
        </div>

        <div className="match-panel">
          <div>
            <p className="eyebrow">Current Match</p>
            <h3>{selectedWorkflow.title}</h3>
            <p>{selectedWorkflow.summary}</p>
          </div>
          <button className="primary-button" onClick={handleStart} type="button">
            Start Step Guide
          </button>
        </div>

        {matches.length === 0 ? (
          <div className="warning-box">
            <strong>No exact workflow matched.</strong>
            <p>
              The guide is falling back to the closest path for this entry. Adjust your selections
              if you expected a species-specific workflow.
            </p>
          </div>
        ) : null}

        <p className="selection-key">Selection key: {selectionSummary}</p>
      </section>

      <section className="plain-card">
        <div className="section-heading">
          <h2>Related Reference Docs</h2>
          <p>Open these for policy or class-style background without losing your selected guide path.</p>
        </div>
        <div className="linked-docs">
          {relatedDocs.map((doc) => (
            <Link key={doc.id} className="linked-doc" to={`/reference/${doc.id}`}>
              <strong>{doc.title}</strong>
              <span>{doc.description}</span>
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
}
