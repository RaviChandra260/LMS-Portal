# LearnSphere — frontend LMS demonstration

A responsive, role-based learning portal built with React 18, Vite 6, Tailwind CSS 3, React Router 6, JavaScript, Lucide React, and LocalStorage. No backend, database, cloud services, or external runtime API. Course art uses local CSS and SVG icons, not remote assets.

## Run in VS Code (Windows, macOS, Linux)

1. Extract the ZIP archive and open the `learnsphere` folder in VS Code (File > Open Folder).
2. Install Node.js 22 LTS (or a supported newer LTS) if you do not have it. Verify in Terminal > New Terminal with `node -v` and `npm -v`.
3. Run `npm install` (requires Internet access once to fetch the open-source development dependencies).
4. Run `npm run dev` and open the local URL printed in the terminal, normally http://localhost:5173.
5. To run the pure JavaScript tests: `npm test` (no third-party dependencies required).
6. To create a production-style static bundle: `npm run build`. Use `npm run preview` to serve the generated `dist` directory. This is still only a demo, not a production-secure LMS.

Do not open `index.html` directly with a file browser; Vite must compile JSX and Tailwind. The hash-based routes also work with static hosting without server rewrite rules.

## Demo login

| Role | Email | Password |
| --- | --- | --- |
| Admin | admin@lms.com | Admin123 |
| Instructor | instructor@lms.com | Instructor123 |
| Student | student@lms.com | Student123 |

The sign-in page has buttons to populate the credentials. Sign out using the sidebar to switch roles. Additional sample accounts: Maya (maya@example.com), Daniel (daniel@example.com), Sam (sam@example.com), all with `Demo1234`. Registration always creates a student; admins can create accounts for any role.

## Features

- Public landing page and authentication; protected dashboard, catalog, profile and notifications.
- Admin: users CRUD, course CRUD, instructor assignment, enrollment reports, enrollment removal, CSV export and grading.
- Instructor: owned course management, lesson content and text materials, assignments, multi-question quizzes, student reports and grading.
- Student: search, filter, sort and enroll; learning list, lesson viewer, completion tracking, downloadable notes, text/code assignment submissions, quizzes with automatic scoring and retry history, grades, downloadable SVG certificates.
- Persistent light/dark mode, responsive navigation, loading fallback for lazy-loaded pages, empty states, form validation, destructive-action confirmations, and notifications for enrollments, content, quiz results, grades and completion.
- Reset Demo Data in the sidebar or on the sign-in screen restores the seed data and signs out.

## Architecture

```text
learnsphere/
  index.html
  package.json
  vite.config.js
  tailwind.config.js
  postcss.config.js
  src/
    main.jsx                 Router, role guards, lazy pages, global toast
    styles.css               Design tokens, Tailwind, responsive styles
    components/
      Layout.jsx             Sidebar, topbar, theme, page loading fallback
      ui.jsx                 Buttons, forms, dialogs, cards, tables, progress
    lib/
      seed.js                Sample users, courses, lessons, quizzes, results
      store.js               Business rules, permissions, persistence, export
      context.jsx            Shared React state, login, session, mutations
    pages/
      Public.jsx             Landing, login, registration
      Dashboard.jsx          Dashboard, profile, notifications
      Learning.jsx           Student-facing course and assessment pages
      Manage.jsx             Admin/instructor CRUD, submissions, reports
  tests/
    store.test.js            Node built-in test runner
  QA.md                      Browser acceptance checklist and test status
```

## Design decisions and limits

- A certificate is unlocked by completing **every lesson** in a nonempty course. Quiz and assignment grades are tracked separately; they do not gate a certificate. Certificates are SVG images and are explicitly marked as unaccredited demo credentials. They can be opened in a browser and printed to PDF if desired.
- Assignments use text/code submissions, learning materials use text and downloadable notes, and quizzes use multiple-choice questions. Due dates are shown, but late submissions are allowed in this demo.
- Instructor ownership is enforced in routes/page views and in the pure data mutation layer. Admins can manage all courses. All access control is demonstration-only: anyone with browser developer tools can alter LocalStorage, including credentials.
- Data and sessions are scoped to this browser and origin. All three roles share the same browser data, so sign out and sign in as another role to demonstrate a workflow. Other browsers/devices do not sync. Concurrent tabs are not synchronized; use a single tab for edits.
- Deleting courses or content removes associated enrollment, progress or assessment records as appropriate. Deleting instructors unassigns their courses; changing assigned user roles requires removing dependent course assignments/enrollments first.
- No real passwords, confidential student records, real credentials, or production data should be entered.
- The development environment used to create this ZIP had no npm registry access and dependencies were not cached. The Node logic tests and JavaScript/JSX parsing ran successfully; a real Vite build and browser UI acceptance run must be completed after installing dependencies. See QA.md.
