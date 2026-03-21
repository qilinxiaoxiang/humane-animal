import { Link, useNavigate, useParams, useSearchParams } from 'react-router-dom';
import { findGuideEntry, resolveWorkflowId } from '../data/content';
import { DecisionOption, DecisionStep, StopState } from '../types';

function hasStop(option: DecisionOption): option is DecisionOption & { stop: StopState } {
  return 'stop' in option;
}

function hasWorkflowId(option: DecisionOption): option is DecisionOption & { workflowId: string } {
  return 'workflowId' in option;
}

function hasNextStepIndex(option: DecisionOption): option is DecisionOption & { nextStepIndex: number } {
  return 'nextStepIndex' in option;
}

/**
 * Walk the decision tree and return:
 * - answered: steps that have been answered (in order walked)
 * - current: the next step needing an answer, or null if done
 * - terminalOption: if the last answered option is a stop or workflowId
 */
function walkDecisionTree(
  steps: DecisionStep[],
  answers: Record<string, string>,
): {
  answered: { step: DecisionStep; option: DecisionOption }[];
  current: DecisionStep | null;
  terminalOption: DecisionOption | null;
} {
  const answered: { step: DecisionStep; option: DecisionOption }[] = [];
  let index = 0;

  while (index < steps.length) {
    const step = steps[index];
    const answerValue = answers[step.key];

    if (!answerValue) {
      return { answered, current: step, terminalOption: null };
    }

    const option = step.options.find((o) => o.id === answerValue);
    if (!option) {
      return { answered, current: step, terminalOption: null };
    }

    answered.push({ step, option });

    if (hasStop(option) || hasWorkflowId(option)) {
      return { answered, current: null, terminalOption: option };
    }

    if (hasNextStepIndex(option)) {
      index = option.nextStepIndex;
    } else {
      index++;
    }
  }

  return { answered, current: null, terminalOption: null };
}

export function GuidePage() {
  const { entryId } = useParams();
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const entry = findGuideEntry(entryId);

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

  const decisionSteps = entry.decisionSteps ?? [];
  const answers = Object.fromEntries(searchParams.entries());
  const { answered, current, terminalOption } = walkDecisionTree(decisionSteps, answers);

  // Resolve the workflow (direct workflowId or computed via resolveWorkflowId)
  let workflow = null;
  if (terminalOption && hasWorkflowId(terminalOption)) {
    const rawId = terminalOption.workflowId;
    const resolvedId = rawId.startsWith('__')
      ? resolveWorkflowId(entry, answers)
      : rawId;
    workflow = resolvedId ? entry.workflows.find((w) => w.id === resolvedId) ?? null : null;
  }

  // If no decision steps, use the single workflow
  if (decisionSteps.length === 0 && entry.workflows.length > 0) {
    workflow = entry.workflows[0];
  }

  const stopState = terminalOption && hasStop(terminalOption) ? terminalOption.stop : null;

  const setAnswer = (stepKey: string, value: string) => {
    // Keep answers for steps before this one in the walk, clear everything after
    const params = new URLSearchParams();
    for (const { step } of answered) {
      if (step.key === stepKey) break;
      if (answers[step.key]) params.set(step.key, answers[step.key]);
    }
    params.set(stepKey, value);
    navigate(`/guide/${entry.id}?${params.toString()}`);
  };

  const resetTo = (stepKey: string) => {
    const params = new URLSearchParams();
    for (const { step } of answered) {
      if (step.key === stepKey) break;
      if (answers[step.key]) params.set(step.key, answers[step.key]);
    }
    navigate(`/guide/${entry.id}?${params.toString()}`);
  };

  const startWorkflow = () => {
    if (!workflow) return;
    const params = new URLSearchParams(searchParams);
    params.set('workflowId', workflow.id);
    navigate(`/guide/${entry.id}/step/1?${params.toString()}`);
  };

  return (
    <main className="page">
      <section className="plain-card compact-header">
        <Link className="back-link" to="/">
          &larr; Home
        </Link>
        <h1>{entry.title}</h1>
        <p className="lead-copy">{entry.description}</p>
      </section>

      {answered.map(({ step, option }) => (
        <section className="plain-card answer-card" key={step.key}>
          <p className="answer-label">{step.question}</p>
          <div className="answer-row">
            <div>
              <strong>{option.label}</strong>
              <p className="lead-copy">{option.description}</p>
            </div>
            <button className="secondary-button small-button" onClick={() => resetTo(step.key)} type="button">
              Change
            </button>
          </div>
        </section>
      ))}

      {current ? (
        <section className="plain-card">
          <div className="section-heading">
            <h2>{current.question}</h2>
          </div>
          <div className="quick-paths">
            {current.options.map((option) => (
              <button
                key={option.id}
                className={`path-card${hasStop(option) ? ' path-card-stop' : ''}`}
                onClick={() => setAnswer(current.key, option.id)}
                type="button"
              >
                <span className="path-title">{option.label}</span>
                <span className="path-description">{option.description}</span>
              </button>
            ))}
          </div>
        </section>
      ) : null}

      {workflow ? (
        <section className="plain-card">
          <div className="section-heading">
            <h2>{workflow.title}</h2>
            <p className="lead-copy">{workflow.steps.length} steps</p>
          </div>
          <button className="primary-button full-button" onClick={startWorkflow} type="button">
            Start steps
          </button>
        </section>
      ) : null}

      {stopState ? (
        <section className="stop-card">
          <h2>{stopState.title}</h2>
          <p className="lead-copy">{stopState.body}</p>
          <div className="callout alert">
            <ul>
              {stopState.actions.map((action) => (
                <li key={action}>{action}</li>
              ))}
            </ul>
          </div>
        </section>
      ) : null}
    </main>
  );
}
