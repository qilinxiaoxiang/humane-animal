import { Link, useParams, useSearchParams } from 'react-router-dom';
import {
  getBlockedSelectionMessage,
  findGuideEntry,
  findMatchingWorkflows,
} from '../data/content';
import { GuideWorkflow, SelectorKey } from '../types';

const selectorKeys: SelectorKey[] = [
  'speciesGroup',
  'ageStage',
  'taskVariant',
  'specialTrainingRequired',
];

function buildWorkflow(
  workflowId: string | null,
  matches: GuideWorkflow[],
): GuideWorkflow | null {
  if (workflowId) {
    const explicit = matches.find((workflow) => workflow.id === workflowId);
    if (explicit) return explicit;
  }

  return matches[0] ?? null;
}

export function StepPage() {
  const { entryId, stepIndex } = useParams();
  const entry = findGuideEntry(entryId);
  const [searchParams] = useSearchParams();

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
    const value =
      searchParams.get(key) ?? entry.selectors.find((selector) => selector.key === key)?.options[0]?.value;
    if (value) acc[key] = value;
    return acc;
  }, {} as Partial<Record<SelectorKey, string>>);

  const matches = findMatchingWorkflows(entry, selection);
  const blockedMessage = getBlockedSelectionMessage(entry.id, selection);
  const workflow = buildWorkflow(searchParams.get('workflowId'), matches);

  if (!workflow) {
    return (
      <main className="page">
        <section className="plain-card">
          <Link className="back-link" to={`/guide/${entry.id}`}>
            ← Back to filters
          </Link>
          <h1>{blockedMessage?.title ?? 'No step flow available'}</h1>
          <p className="lead-copy">
            {blockedMessage?.body ?? 'This selection does not resolve to a step-by-step guide yet.'}
          </p>
          {blockedMessage ? (
            <div className="warning-box">
              <ul>
                {blockedMessage.actions.map((action) => (
                  <li key={action}>{action}</li>
                ))}
              </ul>
            </div>
          ) : null}
        </section>
      </main>
    );
  }

  const currentStepIndex = Math.max(1, Number(stepIndex ?? '1'));
  const clampedStepIndex = Math.min(currentStepIndex, workflow.steps.length);
  const step = workflow.steps[clampedStepIndex - 1];

  const baseParams = new URLSearchParams(searchParams);
  baseParams.set('workflowId', workflow.id);
  Object.entries(selection).forEach(([key, value]) => {
    if (value) baseParams.set(key, value);
  });

  const prevHref =
    clampedStepIndex > 1
      ? `/guide/${entry.id}/step/${clampedStepIndex - 1}?${baseParams.toString()}`
      : `/guide/${entry.id}?${baseParams.toString()}`;

  const nextHref =
    clampedStepIndex < workflow.steps.length
      ? `/guide/${entry.id}/step/${clampedStepIndex + 1}?${baseParams.toString()}`
      : `/guide/${entry.id}?${baseParams.toString()}`;

  return (
    <main className="page">
      <section className="plain-card compact-header">
        <Link className="back-link" to={`/guide/${entry.id}?${baseParams.toString()}`}>
          ← Back to choices
        </Link>
        <p className="eyebrow">{entry.title}</p>
        <h1>{workflow.title}</h1>
      </section>

      <section className="step-card">
        <div className="step-meta">
          <span className="step-progress">Step {clampedStepIndex} of {workflow.steps.length}</span>
        </div>
        <h2>{step.title}</h2>
        <p className="step-body">{step.body}</p>

        {step.checklist && step.checklist.length > 0 ? (
          <div className="callout action-list">
            <h3>Do this</h3>
            <ul>
              {step.checklist.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        ) : null}

        {step.image ? (
          <div className="step-image-wrap">
            <img className="step-image" src={step.image} alt={step.title} />
          </div>
        ) : null}

        {step.cautions.length > 0 ? (
          <div className="callout caution">
            <h3>Watch for</h3>
            <ul>
              {step.cautions.map((caution) => (
                <li key={caution}>{caution}</li>
              ))}
            </ul>
          </div>
        ) : null}

        {step.alerts.length > 0 ? (
          <div className="callout alert">
            <h3>Stop / Call Staff</h3>
            <ul>
              {step.alerts.map((alert) => (
                <li key={alert}>{alert}</li>
              ))}
            </ul>
          </div>
        ) : null}

        <div className="step-nav">
          <Link className="secondary-button" to={prevHref}>
            {clampedStepIndex > 1 ? 'Previous' : 'Back'}
          </Link>
          <Link className="primary-button" to={nextHref}>
            {clampedStepIndex < workflow.steps.length ? 'Next' : 'Done'}
          </Link>
        </div>

        <details className="source-details">
          <summary>Source</summary>
          <p>{step.sourceDoc}</p>
          <p>{step.sourceSection}</p>
        </details>
      </section>
    </main>
  );
}
