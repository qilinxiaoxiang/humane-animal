export type StopState = {
  type: 'stop';
  title: string;
  body: string;
  actions: string[];
};

export type DecisionOption = {
  id: string;
  label: string;
  description: string;
} & (
  | { workflowId: string }
  | { stop: StopState }
  | { nextStepIndex: number }
);

export type DecisionStep = {
  key: string;
  question: string;
  options: DecisionOption[];
};

export type GuideStep = {
  id: string;
  title: string;
  body: string;
  checklist?: string[];
  caution?: string;
  alert?: string;
  image?: string;
};

export type GuideWorkflow = {
  id: string;
  title: string;
  steps: GuideStep[];
};

export type GuideEntry = {
  id: string;
  title: string;
  description: string;
  accent: string;
  decisionSteps?: DecisionStep[];
  workflows: GuideWorkflow[];
};
