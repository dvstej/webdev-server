A5 / ch5 handoff
Extract each ZIP into a separate folder. Back up your existing projects. Copy the contents into the matching original project (keep its .git directory).
Client: npm install (not npm ci; axios was added and the lockfile needs updating). Copy .env.example to .env.local or create .env.local containing NEXT_PUBLIC_HTTP_SERVER=http://localhost:4000.
Server: npm install; npm run dev. Client: npm run dev in another terminal.
Test /lab5/welcome, /lab5/todos/create, /api/courses and /api/courses/RS101/modules on port 4000, and /labs/lab5 and /api/lab5/calculator?a=12&b=30&operation=add on port 3000.
Use ch5 branch in both repos per current assignment page. Render build npm install, start npm start. Vercel NEXT_PUBLIC_HTTP_SERVER must be the actual HTTPS Render URL; redeploy after setting it. Verify server GitHub URL in Labs page.
Limitations: dependency registry inaccessible in this environment, so no full build or live integration test. Account sessions use bearer tokens in sessionStorage rather than textbook express-session cookies. This is a teaching demo with in-memory data and permissive CRUD, not production security. No deployment or grading check performed.
