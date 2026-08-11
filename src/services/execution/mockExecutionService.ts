import { ExecutionRequest, ExecutionResponse, ICodeExecutionService, TestResultItem } from './types';

export class MockExecutionService implements ICodeExecutionService {
  async executeCode(request: ExecutionRequest): Promise<ExecutionResponse> {
    // Artificial latency (300-600ms) to simulate real compilation & execution pipeline
    await new Promise((resolve) => setTimeout(resolve, 400));

    const mainCode = request.files['Main.java'] || Object.values(request.files)[0] || '';

    // Check for user-driven error simulation triggers or simple heuristic syntax checks
    if (request.simulateErrorMode === 'COMPILATION_ERROR' || mainCode.includes('// SIMULATE_COMPILE_ERROR')) {
      return {
        status: 'COMPILATION_ERROR',
        stdout: '',
        stderr: 'Main.java:7: error: \';\' expected\n        System.out.println("Hello Java")\n                                        ^\n1 error',
        executionTimeMs: 120,
        compilationErrorDetails: {
          line: 7,
          column: 41,
          message: "';' expected",
          snippet: 'System.out.println("Hello Java")',
        },
        testResults: [
          {
            id: 't1',
            name: 'Compilation Check',
            passed: false,
            expected: 'Successful compilation',
            actual: 'Compilation failed with 1 error',
            errorDetails: "';' expected at line 7",
          },
        ],
      };
    }

    if (request.simulateErrorMode === 'RUNTIME_ERROR' || mainCode.includes('// SIMULATE_RUNTIME_ERROR')) {
      return {
        status: 'RUNTIME_ERROR',
        stdout: 'Initializing variables...\n',
        stderr: 'Exception in thread "main" java.lang.NullPointerException: Cannot invoke "String.length()" because "str" is null\n\tat Main.main(Main.java:9)',
        executionTimeMs: 210,
        testResults: [
          {
            id: 't1',
            name: 'Execution Safety',
            passed: false,
            expected: 'Clean termination without exception',
            actual: 'java.lang.NullPointerException',
            errorDetails: 'NullPointer at Main.java line 9',
          },
        ],
      };
    }

    // Dynamic variable extraction from student's code
    const nameMatch = mainCode.match(/String\s+name\s*=\s*["']([^"']*)["']/);
    const ageMatch = mainCode.match(/int\s+age\s*=\s*(\d+)/);

    const hasNameVariable = !!nameMatch;
    const hasAgeVariable = !!ageMatch;
    
    // Extract System.out.println statements
    const printMatches = Array.from(mainCode.matchAll(/System\.out\.println\(([^)]+)\);/g));
    const printsOutput = printMatches.length > 0;

    let outputLines: string[] = [];

    if (printsOutput) {
      printMatches.forEach((m) => {
        let expr = m[1].trim();
        // Simple evaluation simulator for print statements
        if (nameMatch) {
          expr = expr.replace(/\bname\b/g, nameMatch[1]);
        }
        if (ageMatch) {
          expr = expr.replace(/\bage\b/g, ageMatch[1]);
        }
        // Remove string concatenation pluses and quotes
        let cleanText = expr
          .split('+')
          .map((part) => part.trim().replace(/^["']|["']$/g, ''))
          .join('');
        
        outputLines.push(cleanText);
      });
    }

    const isPassed = hasNameVariable && hasAgeVariable && printsOutput;

    const simulatedStdout = outputLines.length > 0
      ? outputLines.join('\n')
      : isPassed
      ? `Student Name: ${nameMatch?.[1] || 'Alex'}\nStudent Age: ${ageMatch?.[1] || '22'}`
      : 'Program executed. Output generated:\n(No System.out.println statements found)';

    const testResults: TestResultItem[] = [
      {
        id: 'test-1',
        name: 'Declare String variable "name"',
        passed: hasNameVariable,
        expected: 'Variable `String name` defined with value',
        actual: hasNameVariable ? `Found String name = "${nameMatch[1]}"` : 'Missing `String name` declaration',
      },
      {
        id: 'test-2',
        name: 'Declare int variable "age"',
        passed: hasAgeVariable,
        expected: 'Variable `int age` defined with integer value',
        actual: hasAgeVariable ? `Found int age = ${ageMatch[1]}` : 'Missing `int age` declaration',
      },
      {
        id: 'test-3',
        name: 'Print values using System.out.println',
        passed: printsOutput,
        expected: 'System.out.println statement executed',
        actual: printsOutput ? `Executed ${printMatches.length} print statement(s)` : 'No System.out.println call found',
      },
    ];

    return {
      status: isPassed ? 'SUCCESS' : 'FAILED_TESTS',
      stdout: simulatedStdout,
      stderr: '',
      executionTimeMs: 280,
      testResults,
    };
  }
}

export const mockExecutionService = new MockExecutionService();
