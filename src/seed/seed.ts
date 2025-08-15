import { Lesson } from 'src/modules/lesson/lesson.entity';
import AppDataSource from '../data-source';
import { PROBLEM_TYPE } from 'src/modules/problem/problem.constant';
import { Problem } from 'src/modules/problem/problem.entity';
import { ProblemOption } from 'src/modules/problem-option/problem-option.entity';

async function seed() {
  await AppDataSource.initialize();

  const lessonRepo = AppDataSource.getRepository(Lesson);

  const lessonsTitle = [
    'Basic Arithmetic',
    'Multiplication Mastery',
    'Division Basics',
  ];

  const mapLesson = lessonsTitle.map(async (title) => {
    const lesson = new Lesson();
    lesson.title = title;
    return await lessonRepo.save(lesson);
  });

  const lesson = await Promise.all(mapLesson);

  const problemsArithmetic = [
    {
      lessonId: lesson[0].id,
      question: 'What is 2 + 2?',
      answer: null,
      type: PROBLEM_TYPE.MULTIPLE_CHOICE,
      problemOptions: [
        {
          option: '4',
          isCorrect: true,
        },
        {
          option: '5',
        },
        {
          option: '6',
        },
        {
          option: '8',
        },
      ],
    },
    {
      lessonId: lesson[0].id,
      question: 'What is 10 - 7?',
      answer: null,
      type: PROBLEM_TYPE.MULTIPLE_CHOICE,
      problemOptions: [
        {
          option: '1',
        },
        {
          option: '2',
        },
        {
          option: '3',
          isCorrect: true,
        },
        {
          option: '4',
        },
      ],
    },
    {
      lessonId: lesson[0].id,
      question: 'What is 13 + 10?',
      answer: null,
      type: PROBLEM_TYPE.MULTIPLE_CHOICE,
      problemOptions: [
        {
          option: '33',
        },
        {
          option: '35',
        },
        {
          option: '23',
          isCorrect: true,
        },
        {
          option: '25',
        },
      ],
    },
    {
      lessonId: lesson[0].id,
      question: 'What is 20 - 10?',
      answer: '10',
      type: PROBLEM_TYPE.FILL_IN_THE_BLANK,
    },
  ];

  const problemsRepo = AppDataSource.getRepository(Problem);
  const problemOptionsRepo = AppDataSource.getRepository(ProblemOption);

  for (const problemArithmetic of problemsArithmetic) {
    const problem = new Problem();
    problem.lessonId = problemArithmetic.lessonId;
    problem.question = problemArithmetic.question;
    problem.answer = problemArithmetic.answer;
    problem.type = problemArithmetic.type;

    const savedProblem = await problemsRepo.save(problem);

    if (problemArithmetic.problemOptions && problemArithmetic.problemOptions.length > 0) {
      for (const option of problemArithmetic.problemOptions) {
        const problemOption = new ProblemOption();
        problemOption.problemId = savedProblem.id;
        problemOption.option = option.option;
        problemOption.isCorrect = option.isCorrect ?? false;
        await problemOptionsRepo.save(problemOption);
      }
    }
  }

  console.log('Seeding completed!');
  process.exit(0);
}

seed().catch((err) => {
  console.error('Error during seeding:', err);
  process.exit(1);
});
