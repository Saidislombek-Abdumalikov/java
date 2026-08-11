// TypeScript Domain Models for Java Learning Platform

export type ActivityType = 
  | 'CONCEPT'
  | 'MULTIPLE_CHOICE'
  | 'PREDICT_OUTPUT'
  | 'FIX_THE_CODE'
  | 'FILL_IN_BLANK'
  | 'CODE_FROM_SCRATCH';

export type ProjectTier = 'GUIDED' | 'SEMI_GUIDED' | 'UNGUIDED_CAPSTONE';

export type SubmissionStatus = 
  | 'IDLE'
  | 'RUNNING'
  | 'SUCCESS'
  | 'PASSED'
  | 'COMPILATION_ERROR'
  | 'FAILED_COMPILE'
  | 'FAILED_TESTS'
  | 'RUNTIME_ERROR'
  | 'TIMEOUT';

export interface User {
  id: string;
  email: string;
  username: string;
  displayName: string;
  avatarUrl?: string;
  xp: number;
  level: number;
  streakDays: number;
  createdAt: string;
}

export interface Course {
  id: string;
  slug: string;
  title: string;
  description: string;
  phases: Phase[];
}

export interface Phase {
  id: string;
  slug: string;
  title: string;
  description: string;
  orderIndex: number;
  topics: Topic[];
}

export interface Topic {
  id: string;
  phaseId: string;
  slug: string;
  title: string;
  description: string;
  orderIndex: number;
  lessons: Lesson[];
  masteryScore?: number; // 0 - 100
}

export interface Lesson {
  id: string;
  topicId: string;
  slug: string;
  title: string;
  summary: string;
  orderIndex: number;
  isCompleted?: boolean;
  exercises: Exercise[];
}

export interface ExerciseTestCase {
  id: string;
  name: string;
  input: string;
  expectedOutput: string;
  isHidden: boolean;
}

export interface CodeExamples {
  beginner?: string;
  javaPulse?: string;
  professional?: string;
}

export interface WithoutItComparison {
  without: { en: string; uz: string };
  with: { en: string; uz: string };
}

export interface DebugChallenge {
  instructions: { en: string; uz: string };
  buggyCode: Record<string, string>;
  solutionExplanation: { en: string; uz: string };
}

export interface InterviewQuestion {
  question: { en: string; uz: string };
  answer: { en: string; uz: string };
}

export interface Exercise {
  id: string;
  lessonId: string;
  title: { en: string; uz: string };
  instructions: { en: string; uz: string };
  explanation: { en: string; uz: string };
  tasks: { en: string[]; uz: string[] };
  starterCode: Record<string, string>;
  solutionCode?: Record<string, string>;
  testCases: ExerciseTestCase[];
  hints: { en: string[]; uz: string[] };

  // Master Prompt 11-Step Pedagogical Philosophy Extensions
  whyNeeded?: { en: string; uz: string };
  javaPulseConnection?: { en: string; uz: string };
  withoutIt?: WithoutItComparison;
  codeExamples?: CodeExamples;
  debugChallenge?: DebugChallenge;
  interviewQuestion?: InterviewQuestion;
  engineeringConnection?: { en: string; uz: string };
}

export interface Challenge {
  id: string;
  title: string;
  description: string;
  difficulty: 'EASY' | 'MEDIUM' | 'HARD';
  starterCode: Record<string, string>;
  testCases: ExerciseTestCase[];
}

export interface ProjectTask {
  id: string;
  title: string;
  description: string;
  orderIndex: number;
  isCompleted: boolean;
}

export interface Project {
  id: string;
  slug: string;
  title: string;
  description: string;
  tier: ProjectTier;
  estimatedHours: number;
  starterCode: Record<string, string>;
  tasks: ProjectTask[];
  requirements: string[];
  testCases: ExerciseTestCase[];
  isCompleted?: boolean;
}

export interface Submission {
  id: string;
  userId: string;
  exerciseId: string;
  submittedCode: Record<string, string>;
  status: SubmissionStatus;
  stdout?: string;
  stderr?: string;
  executionMs?: number;
  createdAt: string;
}

export interface Progress {
  userId: string;
  completedLessonIds: string[];
  completedProjectIds: string[];
  totalCodeExecutions: number;
  lastActiveLessonId?: string;
}

export interface Mastery {
  userId: string;
  topicId: string;
  topicTitle: string;
  masteryScore: number; // 0 - 100
  attemptsCount: number;
  errorCount: number;
  hintsRequested: number;
  lastPracticed: string;
}

export interface Achievement {
  id: string;
  title: string;
  description: string;
  icon: string;
  unlockedAt?: string;
  isUnlocked: boolean;
}
