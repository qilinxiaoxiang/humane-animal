import { Link, useNavigate, useParams, useSearchParams } from 'react-router-dom';
import {
  findGuideEntry,
  findMatchingWorkflows,
  getBlockedSelectionMessage,
} from '../data/content';
import { SelectorKey } from '../types';

type DecisionOption = {
  value: string;
  label: string;
  description: string;
};

type DecisionStep = {
  key: string;
  title: string;
  when?: (answers: Record<string, string>) => boolean;
  options: DecisionOption[];
};

const avianSteps: DecisionStep[] = [
  {
    key: 'birdType',
    title: 'What bird is on the green tag?',
    options: [
      { value: 'songbird-standard', label: 'Standard songbird', description: 'The tag shows a normal timer bird that gets HiPro.' },
      { value: 'cedar-waxwing', label: 'Cedar waxwing', description: 'This bird gets fruit plus HiPro.' },
      { value: 'special-trained', label: 'Finch, wren, or hummingbird', description: 'This is a special feeding case. Stop and get staff.' },
      { value: 'not-on-timer', label: 'Not a green-tag timer bird', description: 'Adult songbird, waterbird, pigeon, dove, or bird of prey.' },
    ],
  },
];

const mammalSteps: DecisionStep[] = [
  {
    key: 'species',
    title: 'Which mammal are you feeding?',
    options: [
      { value: 'squirrel', label: 'Squirrel', description: 'Bottle feeding steps for a squirrel baby.' },
      { value: 'opossum', label: 'Opossum', description: 'Tube feeding steps for a baby opossum.' },
      { value: 'call-staff', label: 'I need staff help first', description: 'Show the stop instructions instead of the feeding flow.' },
    ],
  },
];

const qualitySteps: DecisionStep[] = [
  {
    key: 'task',
    title: 'What job are you doing?',
    options: [
      { value: 'dishes', label: 'Wash dishes', description: 'Dirty Dish Cart, dishwasher, bleach fallback.' },
      { value: 'laundry', label: 'Do laundry', description: 'Washer, dryer, lint trap, folding.' },
      { value: 'other', label: 'Other QC task', description: 'Ask staff first, then do the assigned support task.' },
    ],
  },
];

function getDecisionSteps(entryId: string): DecisionStep[] {
  if (entryId === 'avian-nursery') return avianSteps;
  if (entryId === 'mammal-nursery') return mammalSteps;
  if (entryId === 'quality-care') return qualitySteps;
  return [];
}

function buildSelection(
  entryId: string,
  answers: Record<string, string>,
): Partial<Record<SelectorKey, string>> {
  if (entryId === 'avian-nursery') {
    if (answers.birdType === 'songbird-standard') {
      return { taskVariant: 'feeding', speciesGroup: 'songbird-standard', specialTrainingRequired: 'yes' };
    }
    if (answers.birdType === 'cedar-waxwing') {
      return { taskVariant: 'feeding', speciesGroup: 'cedar-waxwing', specialTrainingRequired: 'yes' };
    }
    if (answers.birdType === 'special-trained') {
      return { taskVariant: 'feeding', speciesGroup: 'finch', specialTrainingRequired: 'no' };
    }
    if (answers.birdType === 'not-on-timer') {
      return { taskVariant: 'feeding', speciesGroup: 'not-on-timer' };
    }
  }

  if (entryId === 'mammal-nursery') {
    if (answers.species === 'squirrel') {
      return { taskVariant: 'feeding', speciesGroup: 'squirrel', specialTrainingRequired: 'yes' };
    }
    if (answers.species === 'opossum') {
      return { taskVariant: 'feeding', speciesGroup: 'opossum', specialTrainingRequired: 'yes' };
    }
    if (answers.species === 'call-staff') {
      return { taskVariant: 'feeding', speciesGroup: 'squirrel', specialTrainingRequired: 'no' };
    }
  }

  if (entryId === 'formula-how-to') {
    return { speciesGroup: 'formula', ageStage: 'general', taskVariant: 'mixing', specialTrainingRequired: 'yes' };
  }

  if (entryId === 'quality-care') {
    return { speciesGroup: 'quality-care', ageStage: 'general', taskVariant: answers.task };
  }

  return {};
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

  const decisionSteps = getDecisionSteps(entry.id);
  const answers = Object.fromEntries(searchParams.entries());
  const visibleSteps = decisionSteps.filter((step) => !step.when || step.when(answers));
  const nextStep = visibleSteps.find((step) => !answers[step.key]);
  const selection = buildSelection(entry.id, answers);
  const workflow = !nextStep ? findMatchingWorkflows(entry, selection)[0] ?? null : null;
  const blockedMessage = !nextStep ? getBlockedSelectionMessage(entry.id, selection) : null;

  const setAnswer = (key: string, value: string) => {
    const params = new URLSearchParams();
    decisionSteps.forEach((step) => {
      if (step.key === key) {
        params.set(step.key, value);
        return;
      }
      if (answers[step.key] && !nextStep) {
        params.set(step.key, answers[step.key]);
      }
      if (answers[step.key] && nextStep && decisionSteps.indexOf(step) < decisionSteps.indexOf(nextStep)) {
        params.set(step.key, answers[step.key]);
      }
    });
    navigate(`/guide/${entry.id}?${params.toString()}`);
  };

  const resetTo = (stepKey: string) => {
    const params = new URLSearchParams();
    for (const step of decisionSteps) {
      if (step.key === stepKey) break;
      if (answers[step.key]) params.set(step.key, answers[step.key]);
    }
    navigate(`/guide/${entry.id}?${params.toString()}`);
  };

  const startWorkflow = () => {
    if (!workflow) return;
    const params = new URLSearchParams();
    Object.entries(selection).forEach(([key, value]) => {
      if (value) params.set(key, value);
    });
    params.set('workflowId', workflow.id);
    navigate(`/guide/${entry.id}/step/1?${params.toString()}`);
  };

  return (
    <main className="page">
      <section className="plain-card compact-header">
        <Link className="back-link" to="/">
          ← Home
        </Link>
        <h1>{entry.title}</h1>
        <p className="lead-copy">{entry.description}</p>
      </section>

      {visibleSteps
        .filter((step) => answers[step.key])
        .map((step) => {
          const choice = step.options.find((option) => option.value === answers[step.key]);
          if (!choice) return null;
          return (
            <section className="plain-card answer-card" key={step.key}>
              <p className="answer-label">{step.title}</p>
              <div className="answer-row">
                <div>
                  <strong>{choice.label}</strong>
                  <p className="lead-copy">{choice.description}</p>
                </div>
                <button className="secondary-button small-button" onClick={() => resetTo(step.key)} type="button">
                  Change
                </button>
              </div>
            </section>
          );
        })}

      {nextStep ? (
        <section className="plain-card">
          <div className="section-heading">
            <h2>{nextStep.title}</h2>
          </div>
          <div className="quick-paths">
            {nextStep.options.map((option) => (
              <button
                key={option.value}
                className="path-card"
                onClick={() => setAnswer(nextStep.key, option.value)}
                type="button"
              >
                <span className="path-title">{option.label}</span>
                <span className="path-description">{option.description}</span>
              </button>
            ))}
          </div>
        </section>
      ) : null}

      {!nextStep && workflow ? (
        <section className="plain-card">
          <div className="section-heading">
            <h2>{workflow.title}</h2>
            <p>{workflow.steps.length} small steps</p>
          </div>
          <button className="primary-button full-button" onClick={startWorkflow} type="button">
            Start steps
          </button>
        </section>
      ) : null}

      {!nextStep && blockedMessage ? (
        <section className="plain-card">
          <h2>{blockedMessage.title}</h2>
          <p className="lead-copy">{blockedMessage.body}</p>
          <div className="callout alert">
            <ul>
              {blockedMessage.actions.map((action) => (
                <li key={action}>{action}</li>
              ))}
            </ul>
          </div>
        </section>
      ) : null}
    </main>
  );
}
