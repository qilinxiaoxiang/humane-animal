import { Link, useParams, useSearchParams } from 'react-router-dom';
import { findGuideEntry } from '../data/content';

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

  const workflowId = searchParams.get('workflowId');
  const workflow = workflowId
    ? entry.workflows.find((w) => w.id === workflowId) ?? null
    : entry.workflows[0] ?? null;

  if (!workflow) {
    return (
      <main className="page">
        <section className="plain-card">
          <Link className="back-link" to={`/guide/${entry.id}`}>
            &larr; Back
          </Link>
          <h1>No step flow available</h1>
          <p className="lead-copy">This selection does not resolve to a step-by-step guide yet.</p>
        </section>
      </main>
    );
  }

  const currentStepIndex = Math.max(1, Number(stepIndex ?? '1'));
  const clampedStepIndex = Math.min(currentStepIndex, workflow.steps.length);
  const step = workflow.steps[clampedStepIndex - 1];

  const baseParams = new URLSearchParams(searchParams);
  baseParams.set('workflowId', workflow.id);

  const backToGuide = `/guide/${entry.id}?${new URLSearchParams(searchParams).toString()}`;

  const prevHref =
    clampedStepIndex > 1
      ? `/guide/${entry.id}/step/${clampedStepIndex - 1}?${baseParams.toString()}`
      : backToGuide;

  const isLastStep = clampedStepIndex >= workflow.steps.length;
  const nextHref = isLastStep
    ? '/'
    : `/guide/${entry.id}/step/${clampedStepIndex + 1}?${baseParams.toString()}`;

  return (
    <main className="page">
      <section className="plain-card compact-header">
        <Link className="back-link" to={backToGuide}>
          &larr; Back to choices
        </Link>
        <p className="eyebrow">{entry.title}</p>
        <h1>{workflow.title}</h1>
      </section>

      <section className="step-card">
        <div className="step-meta">
          <span className="step-progress">Step {clampedStepIndex} of {workflow.steps.length}</span>
        </div>
        <div className="step-progress-bar">
          <div className="step-progress-fill" style={{ width: `${(clampedStepIndex / workflow.steps.length) * 100}%` }} />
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

        {step.caution ? (
          <div className="callout caution">
            <h3>Watch for</h3>
            <p>{step.caution}</p>
          </div>
        ) : null}

        {step.alert ? (
          <div className="callout alert">
            <h3>Stop / Call Staff</h3>
            <p>{step.alert}</p>
          </div>
        ) : null}

        <div className="step-nav">
          <Link className="secondary-button" to={prevHref}>
            {clampedStepIndex > 1 ? 'Previous' : 'Back'}
          </Link>
          <Link className="primary-button" to={nextHref}>
            {isLastStep ? 'Done' : 'Next'}
          </Link>
        </div>
      </section>
    </main>
  );
}
