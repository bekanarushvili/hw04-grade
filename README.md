# hw04-grade

![Node.js](https://img.shields.io/badge/Node.js-v26.14.0-339933?style=flat&logo=nodedotjs&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-ES6+-F7DF1E?style=flat&logo=javascript&logoColor=black)
![Program](https://img.shields.io/badge/10x-Front--End_Development-0A66C2?style=flat&labelColor=ff2257)

Fourth JavaScript homework completed as part of the **10x Front-End Development Program**, practicing conditional branching with an `if / else if / else` chain, pass/fail status assignment with a ternary operator, and grade messages with a `switch` statement including `break` and `default`.

## Project Structure
- `grade.js` — Maps a score from 0 to 100 to a letter grade, determines pass/fail status using `51` as the passing threshold, and logs a short message via `switch`.
- `README.md` — Documents the project structure, test results table, and separate terminal runs across boundary scores.

## Test Results Table

| Score | Expected Grade / Status | Program Output |
|:---:|---|---|
| 0 | F (not passed) | Grade: F<br>Status: not passed<br>Failed. You need to study more. |
| 50 | F (not passed) | Grade: F<br>Status: not passed<br>Failed. You need to study more. |
| 51 | E (passed) | Grade: E<br>Status: passed<br>You barely passed. |
| 87 | B (passed) | Grade: B<br>Status: passed<br>Very good job! |
| 91 | A (passed) | Grade: A<br>Status: passed<br>Excellent work! |
| 100 | A (passed) | Grade: A<br>Status: passed<br>Excellent work! |

## Program Output
```text
$ node grade.js
Score: 87
Grade: B
Status: passed
Very good job!
```
