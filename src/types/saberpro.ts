export type ModuleId =
  | 'lectura-critica'
  | 'razonamiento-cuantitativo'
  | 'competencias-ciudadanas'
  | 'comunicacion-escrita'
  | 'ingles'
  | 'diseno-software'
  | 'formulacion-proyectos'
  | 'gestion-proyectos'
  | 'pensamiento-cientifico'
  | 'gestion-organizaciones'
  | 'gestion-financiera'
  | 'comunicacion-juridica'
  | 'atencion-salud'
  | 'ensenar-formar-evaluar';

export type CareerId =
  | 'solo-genericas'
  | 'ing-sistemas'
  | 'otras-ingenierias'
  | 'admin-economia'
  | 'derecho'
  | 'salud'
  | 'educacion'
  | 'personalizado';

export interface CareerProfile {
  id: CareerId;
  name: string;
  shortName: string;
  description: string;
  specificModules: ModuleId[];
  areaBadge: string;
}

export type ModuleCategory = 'generica' | 'especifica';

export type OptionKey = 'A' | 'B' | 'C' | 'D' | 'E' | 'F' | 'G' | 'H';

export type EnglishPart = 1 | 2 | 3 | 4 | 5 | 6 | 7;

export type CEFRLevel = '-A1' | 'A1' | 'A2' | 'B1' | 'B2';

export type PerformanceLevel = 1 | 2 | 3 | 4;

export interface AfirmacionMeta {
  id: string;
  label: string;
  shortLabel: string;
  description: string;
}

export interface ModuleMeta {
  id: ModuleId;
  name: string;
  shortName: string;
  category: ModuleCategory;
  description: string;
  officialQuestionCount: number;
  officialMinutes: number;
  isOpenEnded?: boolean;
  editionNote?: string;
  accentColor: string;
  icon: string;
  afirmaciones: AfirmacionMeta[];
}

export interface QuestionOption {
  key: OptionKey;
  text: string;
}

export interface TableVisualBlock {
  type: 'table';
  title?: string;
  caption?: string;
  headers: string[];
  rows: (string | number)[][];
  align?: ('left' | 'center' | 'right')[];
}

export interface BarChartSeries {
  name: string;
  values: number[];
  color?: string;
}

export interface BarChartVisualBlock {
  type: 'bar-chart';
  title: string;
  subtitle?: string;
  xLabels: string[];
  series: BarChartSeries[];
  yUnit?: string;
  caption?: string;
}

export interface LineChartSeries {
  name: string;
  values: number[];
  color?: string;
}

export interface LineChartVisualBlock {
  type: 'line-chart';
  title: string;
  subtitle?: string;
  xLabels: string[];
  series: LineChartSeries[];
  yUnit?: string;
  caption?: string;
}

export interface UmlClassNode {
  id: string;
  name: string;
  stereotype?: string;
  attributes: string[];
  methods: string[];
  x: number;
  y: number;
  width?: number;
}

export interface UmlRelation {
  from: string;
  to: string;
  kind: 'inheritance' | 'implementation' | 'composition' | 'aggregation' | 'association' | 'dependency';
  label?: string;
  fromCard?: string;
  toCard?: string;
}

export interface UmlClassVisualBlock {
  type: 'uml-class';
  title: string;
  caption?: string;
  classes: UmlClassNode[];
  relations: UmlRelation[];
}

export interface UmlUseCaseNode {
  id: string;
  label: string;
  x: number;
  y: number;
}

export interface UmlActorNode {
  id: string;
  label: string;
  x: number;
  y: number;
}

export interface UmlUseCaseLink {
  from: string;
  to: string;
  label?: string;
  dashed?: boolean;
}

export interface UmlUseCaseVisualBlock {
  type: 'uml-usecase';
  title: string;
  systemName: string;
  caption?: string;
  actors: UmlActorNode[];
  useCases: UmlUseCaseNode[];
  links: UmlUseCaseLink[];
}

export interface ArchNode {
  id: string;
  label: string;
  sublabel?: string;
  x: number;
  y: number;
  w?: number;
  h?: number;
  kind?: 'client' | 'gateway' | 'service' | 'db' | 'queue' | 'cache' | 'external';
}

export interface ArchEdge {
  from: string;
  to: string;
  label?: string;
  bidirectional?: boolean;
}

export interface ArchitectureFlowVisualBlock {
  type: 'architecture-flow';
  title: string;
  caption?: string;
  nodes: ArchNode[];
  edges: ArchEdge[];
}

export interface CpmActivity {
  id: string;
  label: string;
  duration: number;
  unit?: string;
  deps: string[];
  x: number;
  y: number;
}

export interface CpmNetworkVisualBlock {
  type: 'cpm-network';
  title: string;
  caption?: string;
  unit?: string;
  activities: CpmActivity[];
}

export interface NoticeSignVisualBlock {
  type: 'notice-sign';
  heading?: string;
  body: string;
  footer?: string;
  variant?: 'warning' | 'info' | 'prohibition' | 'store';
}

export interface DialogueLine {
  speaker: string;
  text: string;
  isBlank?: boolean;
}

export interface DialogueVisualBlock {
  type: 'dialogue';
  context?: string;
  lines: DialogueLine[];
}

export interface CodeSnippetVisualBlock {
  type: 'code-snippet';
  title?: string;
  language: string;
  code: string;
  caption?: string;
}

export type VisualBlock =
  | TableVisualBlock
  | BarChartVisualBlock
  | LineChartVisualBlock
  | UmlClassVisualBlock
  | UmlUseCaseVisualBlock
  | ArchitectureFlowVisualBlock
  | CpmNetworkVisualBlock
  | NoticeSignVisualBlock
  | DialogueVisualBlock
  | CodeSnippetVisualBlock;

export interface Question {
  id: string;
  moduleId: ModuleId;
  afirmacionId: string;
  difficulty: 1 | 2 | 3;
  englishPart?: EnglishPart;
  cefrLevel?: CEFRLevel;
  contextTitle?: string;
  passage?: string;
  visual?: VisualBlock;
  /** Used in English Part 1 (shared A-H word bank) */
  sharedWordBank?: QuestionOption[];
  /** Used in English Part 4 / 7 to highlight the active blank like [1] */
  activeBlankNumber?: number;
  prompt: string;
  options: QuestionOption[];
  correctKey: OptionKey;
  hint: string;
  explanation: string;
  distractorNotes: Partial<Record<OptionKey, string>>;
}

export interface GuideSection {
  title: string;
  summary: string;
  bullets: string[];
  tip?: string;
  formulaBox?: { label: string; expression: string; note?: string }[];
  table?: {
    headers: string[];
    rows: string[][];
  };
}

export interface StudyGuide {
  moduleId: ModuleId;
  overview: string;
  examFormat: string;
  timeBudgetTip: string;
  sections: GuideSection[];
  commonTraps: { trap: string; howToAvoid: string }[];
}

export interface EnglishPartGuide {
  part: EnglishPart;
  title: string;
  cefrRange: string;
  officialCount: number;
  skillTested: string;
  format: string;
  strategies: string[];
}

export interface EnglishGrammarLesson {
  id: string;
  title: string;
  level: CEFRLevel;
  summary: string;
  rules: { pattern: string; usage: string; example: string }[];
  commonMistakes: string[];
}

export interface EnglishFlashcard {
  id: string;
  deck: 'conectores' | 'tecnologia' | 'academico' | 'false-friends' | 'avisos-cotidiano';
  front: string;
  translation: string;
  example: string;
  tip: string;
  level: CEFRLevel;
}

export interface EssayPrompt {
  id: string;
  title: string;
  category: string;
  situation: string;
  guidingQuestion: string;
  suggestedAngles: { forAngle: string; againstAngle: string };
}

export interface RubricCriterion {
  id: 'planteamiento' | 'organizacion' | 'expresion';
  title: string;
  description: string;
  levels: { level: 1 | 2 | 3 | 4; label: string; descriptor: string }[];
}

export interface QuestionProgress {
  attempts: number;
  correct: number;
  lastAnswerKey: OptionKey | null;
  lastWasCorrect: boolean;
  consecutiveCorrect: number;
  inErrorQueue: boolean;
  mastered: boolean;
  flagged: boolean;
  updatedAt: string;
}

export interface ExamModuleResult {
  moduleId: ModuleId;
  correct: number;
  total: number;
  estimatedScore: number;
}

export interface ExamSessionRecord {
  id: string;
  mode: 'diagnostico' | 'express' | 'genericas' | 'completo';
  createdAt: string;
  durationSeconds: number;
  selectedSpecifics: ModuleId[];
  totalCorrect: number;
  totalQuestions: number;
  globalEstimatedScore: number | null;
  moduleResults: ExamModuleResult[];
  answers: Record<string, OptionKey>;
}

export interface EssayEntry {
  id: string;
  promptId: string;
  title: string;
  content: string;
  wordCount: number;
  paragraphCount: number;
  elapsedSeconds: number;
  rubricScores: Partial<Record<RubricCriterion['id'], 1 | 2 | 3 | 4>>;
  updatedAt: string;
}

export type FontScale = 'normal' | 'large' | 'xlarge';

export interface DailyActivityEntry {
  questions: number;
  flashcards: number;
  essays: number;
}

export interface UserProgress {
  version: 1;
  theme: 'light' | 'dark';
  careerId?: CareerId;
  customSpecifics?: ModuleId[];
  fontScale?: FontScale;
  examDate?: string | null;
  dailyGoal?: number;
  dailyActivity?: Record<string, DailyActivityEntry>;
  questions: Record<string, QuestionProgress>;
  flashcardsMastered: string[];
  examHistory: ExamSessionRecord[];
  essays: EssayEntry[];
}
