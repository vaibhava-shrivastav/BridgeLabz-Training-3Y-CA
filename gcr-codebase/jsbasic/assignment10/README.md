# Assignment 10 - API demos

Each question has its own `db.json` and JSON Server port. Start each command in a separate terminal from `gcr-codebase/jsbasic/assignment10`:

```powershell
npx json-server@0.17.4 --watch question1\db.json --port 3001
npx json-server@0.17.4 --watch question2\db.json --port 3002
npx json-server@0.17.4 --watch question3\db.json --port 3003
npx json-server@0.17.4 --watch question4\db.json --port 3004
npx json-server@0.17.4 --watch question5\db.json --port 3005
npx json-server@0.17.4 --watch question6\db.json --port 3006
```

Serve `index.html` and the question pages with VS Code Live Server (or another local static server). Open the question from the index after its matching JSON Server is running. Do not point a question at another question's JSON file.

| Question | API port | Main endpoints |
| --- | ---: | --- |
| Q1 | 3001 | `/products?q=...` |
| Q2 | 3002 | `/employees`, `/employees/:id` |
| Q3 | 3003 | `/tasks`, `/tasks/:id` |
| Q4 | 3004 | `/users`, `/orders`, `/products` |
| Q5 | 3005 | `/timetable?day=Monday` |
| Q6 | 3006 | `/users?email=...`, `/users` |

