import { Course, Project, User, Mastery, Achievement } from '@/types/domain';

export const mockUser: User = {
  id: 'usr_01',
  email: 'student@example.com',
  username: 'javadeveloper',
  displayName: 'Alex Rivers',
  avatarUrl: '',
  xp: 350,
  level: 2,
  streakDays: 4,
  createdAt: '2026-08-01T10:00:00Z',
};

export interface LocalizedExercise {
  id: string;
  lessonId: string;
  title: { en: string; uz: string };
  instructions: { en: string; uz: string };
  explanation: { en: string; uz: string };
  tasks: { en: string[]; uz: string[] };
  starterCode: Record<string, string>;
  hints: { en: string[]; uz: string[] };
  testCases: any[];

  // 11-Step Pedagogical Extensions
  whyNeeded?: { en: string; uz: string };
  javaPulseConnection?: { en: string; uz: string };
  withoutIt?: {
    without: { en: string; uz: string };
    with: { en: string; uz: string };
  };
  codeExamples?: {
    beginner?: string;
    javaPulse?: string;
    professional?: string;
  };
  debugChallenge?: {
    instructions: { en: string; uz: string };
    buggyCode: Record<string, string>;
    solutionExplanation: { en: string; uz: string };
  };
  interviewQuestion?: {
    question: { en: string; uz: string };
    answer: { en: string; uz: string };
  };
  engineeringConnection?: { en: string; uz: string };
}

export const mockExercises: LocalizedExercise[] = [
  {
    id: 'ex_vars_01',
    lessonId: 'lesson_hello_java',
    title: {
      en: 'Lesson 1: Declaring Variables in Java',
      uz: '1-Dars: Java o\'zgaruvchilarini e\'lon qilish (`declare`)',
    },
    instructions: {
      en: 'Create two variables: a `String` named `name` set to `"Alex"`, and an `int` named `age` set to `22`. Print both values using `System.out.println()`.',
      uz: 'Ikkita o\'zgaruvchi e\'lon qiling (`declare`): `"Alex"` qiymatiga ega `String` turidagi `name` o\'zgaruvchisi va `22` qiymatiga ega `int` turidagi `age` o\'zgaruvchisi. Ikkala qiymatni `System.out.println()` yordamida ekranga chiqaring.',
    },
    explanation: {
      en: 'Java is a strongly typed language. Every piece of data in RAM must have a declared type such as `int`, `double`, `boolean`, or `String`. Syntax: `Type variableName = value;`',
      uz: 'Java qat\'iy tiplashtirilgan (`strongly typed`) tildir. Xotiradagi (RAM) har bir ma\'lumot `int`, `double`, `boolean` yoki `String` kabi e\'lon qilingan turga ega bo\'lishi shart. Sintaksis: `Type variableName = value;`',
    },
    tasks: {
      en: [
        'Declare a `String name = "Alex";` variable.',
        'Declare an `int age = 22;` variable.',
        'Use `System.out.println` to print the formatted values.',
      ],
      uz: [
        '`String name = "Alex";` o\'zgaruvchisini e\'lon qiling (`declare`).',
        '`int age = 22;` o\'zgaruvchisini e\'lon qiling (`declare`).',
        '`System.out.println` yordamida qiymatlarni ekranga chiqaring.',
      ],
    },
    starterCode: {
      'Main.java': `public class Main {
    public static void main(String[] args) {
        // TODO: Declare a String variable 'name' with value "Alex"
        
        // TODO: Declare an int variable 'age' with value 22
        
        // TODO: Print student info using System.out.println()
        
    }
}`,
    },
    hints: {
      en: [
        'Remember that String starts with a capital S: `String name = "Alex";`',
        'Primitive integer type is lowercase `int`: `int age = 22;`',
        'Don\'t forget semicolons `;` at the end of every Java statement!',
      ],
      uz: [
        '`String` turi bosh harf S bilan yozilishini esdan chiqarmang: `String name = "Alex";`',
        'Butun son primitive turi kichik harf bilan yoziladi: `int age = 22;`',
        'Har bir Java ko\'rsatmasi oxirida nuqta-vergul `;` qo\'yishni unutmang!',
      ],
    },
    testCases: [],

    // 11-Step Pedagogical Philosophy Content
    whyNeeded: {
      en: 'Computers need dedicated RAM memory slots to store user inputs, scores, and active states. Variables give these raw binary memory addresses human-readable names and strict type safety.',
      uz: 'Kompyuterlar foydalanuvchi kiritgan ma\'lumotlar, ballar va holatlarni xotirada (RAM) saqlashi kerak. O\'zgaruvchilar ikkilik xotira manzillariga tushunarli nom va tiplar xavfsizligini beradi.',
    },
    javaPulseConnection: {
      en: 'Inside JavaPulse, variables store your student username (`String username`), earned experience (`int xp`), active level (`int level`), and daily streak count (`int streakDays`).',
      uz: 'JavaPulse ilovasi ichida o\'zgaruvchilar sizning foydalanuvchi ismingiz (`String username`), to\'plangan ballaringiz (`int xp`), darajangiz (`int level`) va ketma-ketlik kunlaringizni (`int streakDays`) saqlaydi.',
    },
    withoutIt: {
      without: {
        en: 'Without variables, values cannot be reused or updated in program execution, forcing static hardcoded data everywhere.',
        uz: 'O\'zgaruvchilarsiz qiymatlarni dasturda qayta ishlatib yoki yangilab bo\'lmaydi va barcha ma\'lumotlar qotirilgan (hardcoded) bo\'lib qoladi.',
      },
      with: {
        en: 'With variables, dynamic data flows smoothly through your software algorithms.',
        uz: 'O\'zgaruvchilar bilan dinamik ma\'lumotlar dasturiy algoritmlaringiz orqali erkin va xavfsiz harakatlanadi.',
      },
    },
    codeExamples: {
      beginner: `String name = "Alex";\nint age = 22;`,
      javaPulse: `String studentName = "Alex Rivers";\nint studentXp = 350;\nint streakDays = 4;`,
      professional: `public class UserProfile {\n    private final String userId;\n    private String displayName;\n    private int totalXp;\n}`,
    },
    debugChallenge: {
      instructions: {
        en: 'Diagnose why this code fails compilation. Fix missing semicolons and incorrect type declarations.',
        uz: 'Ushbu kod nega kompilyatsiya bo\'lmayotganini aniqlang. Tushirib qoldirilgan nuqta-vergul va noto\'g\'ri tiplarni tuzating.',
      },
      buggyCode: {
        'Main.java': `public class Main {
    public static void main(String[] args) {
        string name = "Alex"
        Int age = "22";
        System.out.println(name + age);
    }
}`,
      },
      solutionExplanation: {
        en: 'In Java: `String` must be capitalized, integer values must not be quoted (`int age = 22`), `int` is lowercase, and statements require semicolons `;`.',
        uz: 'Java-da: `String` bosh harf bilan yoziladi, int qiymatlar qo\'shtirnoqsiz bo\'ladi (`int age = 22`), `int` kichik harf bo\'ladi va har bir ko\'rsatma oxirida nuqta-vergul `;` shart.',
      },
    },
    interviewQuestion: {
      question: {
        en: 'What is the difference between Primitive Data Types and Reference Data Types in Java?',
        uz: 'Java-da Primitiv Tiplar va Havola (Reference) Tiplari o\'rtasidagi farq nimada?',
      },
      answer: {
        en: 'Primitive types (int, double, boolean, char) store raw values directly on the Stack. Reference types (String, Arrays, Objects) store reference memory addresses pointing to dynamic objects created on the Heap.',
        uz: 'Primitiv tiplar (int, double, boolean, char) qiymatning o\'zini to\'g\'ridan-to\'g\'ri Stek (Stack) xotirada saqlaydi. Havola tiplar (String, Massivlar, Ob\'ektlar) esa Xip (Heap) xotiradagi ob\'ekt manzilini saqlaydi.',
      },
    },
    engineeringConnection: {
      en: 'Enterprise Java applications rely on strict type declarations to prevent memory corruption and type-mismatch bugs in large production microservices.',
      uz: 'Katta kompaniya Java tizimlari xotiraning buzilishi va xato tiplar tufayli kelib chiquvchi bug\'larning oldini olish uchun qat\'iy tiplar xavfsizligiga tayanadi.',
    },
  },
  {
    id: 'ex_logic_02',
    lessonId: 'lesson_if_else',
    title: {
      en: 'Lesson 2: Conditionals & If Statements',
      uz: '2-Dars: Shart Operatorlari (If / Else)',
    },
    instructions: {
      en: 'Write an `if / else` statement that checks if `score >= 60`. Print `"PASS"` if true, otherwise print `"FAIL"`.',
      uz: '`score >= 60` shartini tekshiradigan `if / else` operatorini yozing. Agar shart bajarilsa `"PASS"`, aks holda `"FAIL"` deb ekranga chiqaring.',
    },
    explanation: {
      en: 'Conditionals control application flow based on boolean expressions (`true` or `false`). Syntax: `if (condition) { ... } else { ... }`',
      uz: 'Shart operatorlari dastur oqimini mantiqiy expressions (`true` yoki `false`) asosida boshqaradi. Sintaksis: `if (shart) { ... } else { ... }`',
    },
    tasks: {
      en: [
        'Declare an `int score = 75;` variable.',
        'Add an `if (score >= 60)` block printing `"PASS"`.',
        'Add an `else` block printing `"FAIL"`.',
      ],
      uz: [
        '`int score = 75;` o\'zgaruvchisini e\'lon qiling (`declare`).',
        '`if (score >= 60)` bloki ichida `"PASS"` deb ekranga chiqaring.',
        '`else` bloki ichida `"FAIL"` deb ekranga chiqaring.',
      ],
    },
    starterCode: {
      'Main.java': `public class Main {
    public static void main(String[] args) {
        int score = 75;
        
        // TODO: Write if / else logic here
        
    }
}`,
    },
    hints: {
      en: [
        'Use standard Java comparison operator: `score >= 60`',
        'Format: `if (score >= 60) { System.out.println("PASS"); } else { System.out.println("FAIL"); }`',
      ],
      uz: [
        'Standart taqqoslash operatoridan foydalaning: `score >= 60`',
        'Format: `if (score >= 60) { System.out.println("PASS"); } else { System.out.println("FAIL"); }`',
      ],
    },
    testCases: [],

    // 11-Step Extensions
    whyNeeded: {
      en: 'Software must make dynamic choices based on conditions rather than executing linear instructions blindly.',
      uz: 'Dasturlar ko\'rsatmalarni ko\'r-ko\'rona bajarish o\'rniga sharoitga qarab dinamik qarorlar qabul qilishi kerak.',
    },
    javaPulseConnection: {
      en: 'JavaPulse uses conditionals to check if a lesson is unlocked (`if (userXp >= requiredXp)`), or if test cases pass.',
      uz: 'JavaPulse ilovasi dars ochilganligini tekshirish (`if (userXp >= requiredXp)`) va test natijalarini baholashda shart operatorlaridan foydalanadi.',
    },
    withoutIt: {
      without: {
        en: 'Without conditionals, programs execute every single line sequentially without validation or security checks.',
        uz: 'Shart operatorlarisiz dasturlar xavfsizlik va mantiqiy tekshiruvlarsiz barcha kod satrlarini birin-ketin bajarib ketar edi.',
      },
      with: {
        en: 'With conditionals, programs adapt dynamically to user inputs and security permissions.',
        uz: 'Shart operatorlari yordamida dasturlar foydalanuvchi kiritgan ma\'lumotlar va ruxsatlarga moslashadi.',
      },
    },
    codeExamples: {
      beginner: `if (score >= 60) {\n    System.out.println("PASS");\n}`,
      javaPulse: `if (user.getStreakDays() >= 7) {\n    awardBadge("WEEK_WARRIOR");\n}`,
      professional: `if (submission == null || submission.isEmpty()) {\n    throw new IllegalArgumentException("Invalid submission");\n}`,
    },
    interviewQuestion: {
      question: {
        en: 'What is short-circuit evaluation in Java logical operators (`&&` vs `&`, `||` vs `|`)?',
        uz: 'Java mantiqiy operatorlarida qisqa tutashuv (`short-circuit`) baholash nima (`&&` va `&`, `||` va `|`)?',
      },
      answer: {
        en: 'Short-circuit operators (`&&`, `||`) stop evaluating remaining conditions as soon as the outcome is certain (e.g. if first condition in `&&` is false). Bitwise operators (`&`, `|`) always evaluate all operands.',
        uz: 'Qisqa tutashuv operatorlari (`&&`, `||`) natija aniq bo\'lishi bilan keyingi shartlarni tekshirishni to\'xtatadi (masalan `&&`da birinchi shart false bo\'lsa). Oddiy (`&`, `|`) operatorlar esa barcha operandlarni albatta bajardi.',
      },
    },
  },
  {
    id: 'ex_loops_03',
    lessonId: 'lesson_for_loops',
    title: {
      en: 'Lesson 3: For Loops & Iteration',
      uz: '3-Dars: Takrorlash Operatorlari (For Loop)',
    },
    instructions: {
      en: 'Write a `for` loop that iterates from `1` to `5` and prints each number using `System.out.println(i)`.',
      uz: '`1` dan `5` gacha bo\'lgan sonlarni takrorlaydigan `for` tsiklini yozing va har bir sonni `System.out.println(i)` yordamida ekranga chiqaring.',
    },
    explanation: {
      en: 'For loops execute a block of code a specified number of times. Syntax: `for (int i = 1; i <= count; i++) { ... }`',
      uz: 'For loop kodi ma\'lum son martalik ko\'rsatma bajarilishini ta\'minlaydi. Sintaksis: `for (int i = 1; i <= count; i++) { ... }`',
    },
    tasks: {
      en: [
        'Write a `for (int i = 1; i <= 5; i++)` loop.',
        'Print value of `i` inside loop body.',
      ],
      uz: [
        '`for (int i = 1; i <= 5; i++)` tsiklini yozing.',
        'Tsikl tanasida `i` qiymatini ekranga chiqaring.',
      ],
    },
    starterCode: {
      'Main.java': `public class Main {
    public static void main(String[] args) {
        // TODO: Write a for loop from 1 to 5
        
    }
}`,
    },
    hints: {
      en: [
        'Loop initialization: `int i = 1`',
        'Loop condition: `i <= 5`',
        'Increment operator: `i++`',
      ],
      uz: [
        'Boshlang\'ich qiymat: `int i = 1`',
        'Shart: `i <= 5`',
        'Inkrement operatori: `i++`',
      ],
    },
    testCases: [],

    whyNeeded: {
      en: 'Loops prevent repetitive copy-pasting of identical code statements when processing lists or repeated calculations.',
      uz: 'Tsikllar massiv va ro\'yxatlar bilan ishlashda bir xil kodlarni qayta-qayta nusxalamaslik imkonini beradi.',
    },
    javaPulseConnection: {
      en: 'JavaPulse uses loops to iterate through all exercise test cases and check student outputs automatically.',
      uz: 'JavaPulse barcha mashq testlarini ketma-ket aylanib chiqib, o\'quvchi kodini avtomatik baholashda tsikllardan foydalanadi.',
    },
  },
];

export const mockExercise = mockExercises[0];

export const mockCourse: Course = {
  id: 'course_core_java',
  slug: 'core-java-mastery',
  title: 'Core Java Foundation',
  description: 'Master Java from syntax to Object-Oriented Programming and Core APIs through project-based coding.',
  phases: [
    {
      id: 'phase_01',
      slug: 'java-fundamentals',
      title: '1. Java Fundamentals',
      description: 'Syntax, variables, data types, operators, conditionals, loops, and basic debugging.',
      orderIndex: 1,
      topics: [
        {
          id: 'topic_01_vars',
          phaseId: 'phase_01',
          slug: 'variables-and-types',
          title: 'Variables & Data Types',
          description: 'Learn primitives, Strings, variable declarations, and type casting.',
          orderIndex: 1,
          masteryScore: 85,
          lessons: [
            {
              id: 'lesson_hello_java',
              topicId: 'topic_01_vars',
              slug: 'hello-java-and-variables',
              title: 'Declaring Variables in Java',
              summary: 'Learn how to declare Primitive variables and Strings to store data in memory.',
              orderIndex: 1,
              isCompleted: true,
              exercises: [mockExercises[0] as any],
            },
          ],
        },
        {
          id: 'topic_02_logic',
          phaseId: 'phase_01',
          slug: 'control-flow',
          title: 'Conditionals & Logic',
          description: 'If, else, switch, logical operators, and decision making.',
          orderIndex: 2,
          masteryScore: 60,
          lessons: [
            {
              id: 'lesson_if_else',
              topicId: 'topic_02_logic',
              slug: 'conditionals-and-logic',
              title: 'Conditionals & If Statements',
              summary: 'Control program execution flow using boolean evaluation.',
              orderIndex: 1,
              isCompleted: false,
              exercises: [mockExercises[1] as any],
            },
            {
              id: 'lesson_for_loops',
              topicId: 'topic_02_logic',
              slug: 'for-loops-and-iteration',
              title: 'For Loops & Iteration',
              summary: 'Repeat code blocks multiple times using for loops.',
              orderIndex: 2,
              isCompleted: false,
              exercises: [mockExercises[2] as any],
            },
          ],
        },
      ],
    },
    {
      id: 'phase_02',
      slug: 'methods-and-scope',
      title: '2. Methods & Functions',
      description: 'Methods, parameters, arguments, return values, void, scope, and overloading.',
      orderIndex: 2,
      topics: [
        {
          id: 'topic_methods',
          phaseId: 'phase_02',
          slug: 'methods-basics',
          title: 'Methods & Modular Code',
          description: 'Break code into clean reusable methods and functions.',
          orderIndex: 1,
          masteryScore: 40,
          lessons: [],
        },
      ],
    },
    {
      id: 'phase_03',
      slug: 'arrays-and-collections',
      title: '3. Arrays & Strings',
      description: 'Arrays, 2D arrays, ArrayList, HashSet, HashMap, Iterators, searching and sorting.',
      orderIndex: 3,
      topics: [
        {
          id: 'topic_arrays',
          phaseId: 'phase_03',
          slug: 'arrays-list',
          title: 'Arrays & ArrayList',
          description: 'Fixed vs dynamic collections in Java memory.',
          orderIndex: 1,
          masteryScore: 20,
          lessons: [],
        },
      ],
    },
    {
      id: 'phase_04',
      slug: 'oop-mastery',
      title: '4. Object-Oriented Programming (OOP)',
      description: 'Classes, Objects, Fields, Constructors, Encapsulation, Inheritance, Polymorphism, Interfaces.',
      orderIndex: 4,
      topics: [
        {
          id: 'topic_oop_core',
          phaseId: 'phase_04',
          slug: 'oop-concepts',
          title: 'Encapsulation, Inheritance & Polymorphism',
          description: 'Master core software engineering design patterns in Java.',
          orderIndex: 1,
          masteryScore: 10,
          lessons: [],
        },
      ],
    },
  ],
};

export const mockProjects: Project[] = [
  {
    id: 'proj_01',
    slug: 'salary-calculator',
    title: 'Salary & Tax Calculator',
    description: 'Build a Java utility that calculates gross pay, tax deductions, and net salary based on hourly wages.',
    tier: 'GUIDED',
    estimatedHours: 1.5,
    isCompleted: false,
    requirements: [
      'Define hourly rate and hours worked variables',
      'Calculate gross income with overtime support (>40 hrs)',
      'Apply flat 15% tax deduction',
      'Print formatted financial receipt',
    ],
    starterCode: {
      'SalaryCalculator.java': `public class SalaryCalculator {
    public static void main(String[] args) {
        double hourlyRate = 25.50;
        double hoursWorked = 45.0;
        
        // Write salary calculation logic here
    }
}`,
    },
    tasks: [
      { id: 'pt1', title: 'Calculate standard pay', description: 'Multiply hours (up to 40) by rate', orderIndex: 1, isCompleted: false },
      { id: 'pt2', title: 'Calculate overtime pay', description: 'Apply 1.5x multiplier for hours > 40', orderIndex: 2, isCompleted: false },
      { id: 'pt3', title: 'Format output receipt', description: 'Display gross, tax, and net pay', orderIndex: 3, isCompleted: false },
    ],
    testCases: [],
  },
  {
    id: 'proj_02',
    slug: 'student-score-manager',
    title: 'Student Score Manager',
    description: 'Create an array-based statistics analyzer for class test scores.',
    tier: 'SEMI_GUIDED',
    estimatedHours: 2.5,
    isCompleted: false,
    requirements: [
      'Store scores in an array',
      'Find maximum, minimum, and class average',
      'Count passing students (score >= 60)',
    ],
    starterCode: {
      'ScoreManager.java': `public class ScoreManager {
    public static void main(String[] args) {
        int[] scores = {88, 92, 54, 76, 95, 42, 61};
        // Implement score statistics
    }
}`,
    },
    tasks: [],
    testCases: [],
  },
  {
    id: 'proj_03',
    slug: 'bank-account-system',
    title: 'Banking Management System',
    description: 'Design a multi-class OOP system representing bank accounts, transactions, and customer balances.',
    tier: 'UNGUIDED_CAPSTONE',
    estimatedHours: 5.0,
    isCompleted: false,
    requirements: [
      'Create Account abstract class with deposit/withdraw methods',
      'Implement CheckingAccount and SavingsAccount subclasses',
      'Enforce encapsulation with private fields and validation',
    ],
    starterCode: {
      'Account.java': `public abstract class Account {\n    // Define account properties and abstract methods\n}`,
      'Main.java': `public class Main {\n    public static void main(String[] args) {\n        // Instantiate and test bank accounts\n    }\n}`,
    },
    tasks: [],
    testCases: [],
  },
];

export const mockMasteryStats: Mastery[] = [
  {
    userId: 'usr_01',
    topicId: 'topic_01_vars',
    topicTitle: 'Variables & Data Types',
    masteryScore: 85,
    attemptsCount: 6,
    errorCount: 1,
    hintsRequested: 2,
    lastPracticed: '2026-08-08T12:00:00Z',
  },
  {
    userId: 'usr_01',
    topicId: 'topic_02_logic',
    topicTitle: 'Conditionals & Logic',
    masteryScore: 60,
    attemptsCount: 8,
    errorCount: 5,
    hintsRequested: 4,
    lastPracticed: '2026-08-07T14:30:00Z',
  },
  {
    userId: 'usr_01',
    topicId: 'topic_03_methods',
    topicTitle: 'Methods & Modular Code',
    masteryScore: 40,
    attemptsCount: 3,
    errorCount: 2,
    hintsRequested: 1,
    lastPracticed: '2026-08-06T11:00:00Z',
  },
  {
    userId: 'usr_01',
    topicId: 'topic_04_arrays',
    topicTitle: 'Arrays & Collections',
    masteryScore: 20,
    attemptsCount: 2,
    errorCount: 3,
    hintsRequested: 2,
    lastPracticed: '2026-08-05T09:15:00Z',
  },
  {
    userId: 'usr_01',
    topicId: 'topic_05_oop',
    topicTitle: 'Object-Oriented Java',
    masteryScore: 10,
    attemptsCount: 1,
    errorCount: 2,
    hintsRequested: 1,
    lastPracticed: '2026-08-05T09:15:00Z',
  },
];

export const mockAchievements: Achievement[] = [
  {
    id: 'ach_01',
    title: 'First Compiler Run',
    description: 'Successfully compiled and executed your first Java class.',
    icon: 'Terminal',
    isUnlocked: true,
    unlockedAt: '2026-08-02T11:20:00Z',
  },
  {
    id: 'ach_02',
    title: 'Variables Master',
    description: 'Completed all variable and primitive data type challenges.',
    icon: 'Code2',
    isUnlocked: true,
    unlockedAt: '2026-08-04T16:45:00Z',
  },
  {
    id: 'ach_03',
    title: '4-Day Streak',
    description: 'Logged in and coded for 4 consecutive days.',
    icon: 'Flame',
    isUnlocked: true,
    unlockedAt: '2026-08-08T09:00:00Z',
  },
  {
    id: 'ach_04',
    title: 'OOP Architect',
    description: 'Build your first multi-class Java system.',
    icon: 'Boxes',
    isUnlocked: false,
  },
];
