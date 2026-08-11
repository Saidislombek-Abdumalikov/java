// Code Execution Abstraction Layer Types
import { SubmissionStatus } from '@/types/domain';

export interface ExecutionRequest {
  files: Record<string, string>; // filename -> code string
  lessonId: string;
  exerciseId: string;
  simulateErrorMode?: 'NONE' | 'COMPILATION_ERROR' | 'RUNTIME_ERROR';
}

export interface TestResultItem {
  id: string;
  name: string;
  passed: boolean;
  expected: string;
  actual: string;
  errorDetails?: string;
}

export interface ExecutionResponse {
  status: SubmissionStatus;
  stdout: string;
  stderr: string;
  executionTimeMs: number;
  testResults: TestResultItem[];
  compilationErrorDetails?: {
    line: number;
    column: number;
    message: string;
    snippet: string;
  };
}

export interface ICodeExecutionService {
  executeCode(request: ExecutionRequest): Promise<ExecutionResponse>;
}
