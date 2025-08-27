## Setup Database

1. Turn on your PostgreSQL DB and create a database

2. Create .env file and add your postgres credential
```bash
DATABASE_HOST=
DATABASE_PORT=
DATABASE_USERNAME=
DATABASE_PASSWORD=
DATABASE_NAME=
```

## Setup Project

1. Install dependency

```bash
yarn install
```

2. Run migration command to migrate db

```bash
yarn typerm:run
```

3. Run seed command to input data

```bash
yarn typeorm:seed
```

4. Add port to .env, the default port to run is 3000

```bash
PORT=
```

5. Run command for compile and start project

yarn start:dev

## Time Spent on doing the project

*Assumption: Before I develop the project, i already create ERD and FE design.

HOUR 1-2 => Implement API backend and database for the project
HOUR 3-5 => Implement UI frontend and integration with BE
HOUR 6 => Debug and Testing

I purposely build the system to run smoothly and the database well integrated. This will make student use the app more ratehr than choose another app. I did not build animation, because the time constraint. But if there is no time constraint the animation will be good addition to increase student experience when using the app.

## Approach to designing engaging post-lesson progress reveals

1. Build badge and achievement, so teen can compete to collect all achivement that encourage more learning
2. Gamification, bacause most teen like to play game, this will encourage them to learn more in friendly competitive way. We can build like leaderboard and most streak
3. Reflection, after the lesson we can ask like their opinion about 'what interesting in the lesson today'. it will keep them motivated

## Handle 1000+ students using this simultaneously

We can use caching system like redis to create fast respond or feedback to students. We can also use load balancer on multiple BE server so the process will be smooth

## Product Review

Thing that works well on the product will be the exp and streak that will encourage to make student more motivated to learn. 
Things that need improvement are animation and contents. More animation like confetti and have a mascott will be great addition. More content that can make a lesson will select random question or problem would make the student have more knowledge to multiple case
