import { Lesson } from 'src/modules/lesson/lesson.entity';
import AppDataSource from '../data-source';
import { PROBLEM_TYPE } from 'src/modules/problem/problem.constant';
import { Problem } from 'src/modules/problem/problem.entity';
import { ProblemOption } from 'src/modules/problem-option/problem-option.entity';
import { User } from 'src/modules/users/user.entity';
import { UserProgress } from 'src/modules/user-progress/user-progress.entity';

async function seed() {
  await AppDataSource.initialize();

  const userRepo = AppDataSource.getRepository(User);
  const user = new User();
  user.userName = 'johndoe';
  await userRepo.save(user);

  const userProgressRepo = AppDataSource.getRepository(UserProgress);
  const userProgress = new UserProgress();
  userProgress.user = user;
  userProgress.totalExp = 0;
  userProgress.currentStreak = 0;
  userProgress.longestStreak = 0;
  await userProgressRepo.save(userProgress);

  const lessonRepo = AppDataSource.getRepository(Lesson);

  const lessonsTitle = [
    {
      title: 'Basic Arithmetic',
      problems: [
        {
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
          question: 'What is 20 - 10?',
          answer: '10',
          type: PROBLEM_TYPE.FILL_IN_THE_BLANK,
        },
      ],
    },
    {
      title: 'Multiplication Mastery',
      problems: [
        {
          question: 'What is 2 * 2?',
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
          question: 'What is 10 * 7?',
          answer: null,
          type: PROBLEM_TYPE.MULTIPLE_CHOICE,
          problemOptions: [
            {
              option: '80',
            },
            {
              option: '70',
              isCorrect: true,
            },
            {
              option: '60',
            },
            {
              option: '50',
            },
          ],
        },
        {
          question: 'What is 20 * 10?',
          answer: '200',
          type: PROBLEM_TYPE.FILL_IN_THE_BLANK,
        },
        {
          question: 'What is 20 * 5?',
          answer: '100',
          type: PROBLEM_TYPE.FILL_IN_THE_BLANK,
        },
      ],
    },
    {
      title: 'Division Basics',
      problems: [
        {
          question: 'What is 20 / 10?',
          answer: null,
          type: PROBLEM_TYPE.MULTIPLE_CHOICE,
          problemOptions: [
            {
              option: '2',
              isCorrect: true,
            },
            {
              option: '3',
            },
            {
              option: '1',
            },
            {
              option: '0',
            },
          ],
        },
        {
          question: 'What is 10 / 5?',
          answer: null,
          type: PROBLEM_TYPE.MULTIPLE_CHOICE,
          problemOptions: [
            {
              option: '5',
            },
            {
              option: '4',
            },
            {
              option: '3',
            },
            {
              option: '2',
              isCorrect: true,
            },
          ],
        },
        {
          question: 'What is 20 / 10?',
          answer: '2',
          type: PROBLEM_TYPE.FILL_IN_THE_BLANK,
        },
        {
          question: 'What is 50 / 5?',
          answer: '10',
          type: PROBLEM_TYPE.FILL_IN_THE_BLANK,
        },
      ],
    },
  ];

  const problemsRepo = AppDataSource.getRepository(Problem);
  const problemOptionsRepo = AppDataSource.getRepository(ProblemOption);

  const mapLesson = lessonsTitle.map(async (title) => {
    const lesson = new Lesson();
    lesson.title = title.title;
    await lessonRepo.save(lesson);

    for (const problem of title.problems) {
      const problemEntity = new Problem();
      problemEntity.lessonId = lesson.id;
      problemEntity.question = problem.question;
      problemEntity.answer = problem.answer;
      problemEntity.type = problem.type;

      const savedProblem = await problemsRepo.save(problemEntity);

      if (problem.problemOptions && problem.problemOptions.length > 0) {
        for (const option of problem.problemOptions) {
          const problemOption = new ProblemOption();
          problemOption.problemId = savedProblem.id;
          problemOption.option = option.option;
          problemOption.isCorrect = option.isCorrect ?? false;
          await problemOptionsRepo.save(problemOption);
        }
      }
    }
  });

  await Promise.all(mapLesson);

  console.log('Seeding completed!');
  process.exit(0);
}

seed().catch((err) => {
  console.error('Error during seeding:', err);
  process.exit(1);
});
