export type SelectorKey =
  | 'speciesGroup'
  | 'ageStage'
  | 'taskVariant'
  | 'specialTrainingRequired';

export type SelectorOption = {
  value: string;
  label: string;
  description?: string;
};

export type SelectorDefinition = {
  key: SelectorKey;
  label: string;
  helper: string;
  options: SelectorOption[];
};

export type AppliesWhen = Partial<Record<SelectorKey, string>>;

export type GuideStep = {
  id: string;
  title: string;
  body: string;
  checklist?: string[];
  cautions: string[];
  alerts: string[];
  image?: string;
  sourceDoc: string;
  sourceSection: string;
  appliesWhen?: AppliesWhen;
};

export type GuideWorkflow = {
  id: string;
  title: string;
  summary: string;
  appliesWhen: AppliesWhen;
  steps: GuideStep[];
};

export type GuideEntry = {
  id: string;
  type: 'workflow';
  title: string;
  shortTitle: string;
  description: string;
  accent: string;
  icon: string;
  sourceDocs: string[];
  selectors: SelectorDefinition[];
  quickNotes: string[];
  trainingNote?: string;
  relatedReferenceIds: string[];
  workflows: GuideWorkflow[];
};

export type GuideQuickPath = {
  id: string;
  label: string;
  description: string;
  selection: Partial<Record<SelectorKey, string>>;
};

export type ReferenceSection = {
  id: string;
  title: string;
  summary: string;
  bullets: string[];
};

export type ReferenceDoc = {
  id: string;
  type: 'reference';
  title: string;
  shortTitle: string;
  description: string;
  accent: string;
  icon: string;
  sourceDoc: string;
  sections: ReferenceSection[];
};
