# Verification and acceptance checklist

## Executed in the creation environment

- `npm test`: 14 tests cover login for all roles, invalid login, registration and duplication, user CRUD, course CRUD and ownership, content CRUD, enrollment, lesson completion, progress rounding, certificate SVG generation, quiz scoring and history, assignment submission/edit/grading, validation, profile and notification isolation, LocalStorage round-trip and seed reset, and deletion cleanup.
- All JavaScript and JSX files parsed using the installed TypeScript JavaScript/JSX parser (syntax diagnostics only; not a bundler or runtime check).
- `npm install --offline --ignore-scripts --no-audit --no-fund`: failed with ENOTCACHED; registry DNS also unavailable. Vite production build and browser execution could not be completed in this environment.

## Browser acceptance checklist (run after npm install)

Use a single browser tab, reset demo data first, and keep the browser console open. These are **not executed results**.

| Flow | Actions / expected result |
| --- | --- |
| Landing | Open `/`; header, CTA, featured course links, role overview and theme control render; CTA opens registration or dashboard. |
| Auth | Try an incorrect password; error shown. Use each demo account; dashboard and navigation reflect its role. Sign out and visit a protected URL; redirect to login. |
| Register | Register a unique email with an 8+ character password; student dashboard opens. Duplicate email rejected. |
| Role protection | As student visit `/#/manage/users` and `/#/manage/courses`; redirect to dashboard. As instructor visit `/#/manage/users`; redirect. Visit a course editor owned by another instructor; unavailable message. |
| Admin users | Add an instructor, edit name, cancel delete, then confirm delete; list and counts update. Own account cannot be deleted. |
| Admin course management | Add a course, assign instructor, edit title and instructor, delete course; catalog reflects changes. |
| Instructor content | Sign in as instructor; add a lesson with notes, add an assignment, add a quiz with multiple questions; edit all three; delete temporary content. |
| Student catalog | Search for Python, use level and category filters, sort, clear filters, open course. Enroll in an unjoined course and verify it appears in My Learning. |
| Lesson progress | In Python course, complete the remaining lessons; progress reaches 100%, certificate appears, download notes and certificate. |
| Quiz | Attempt Python quiz using answers def, list, 3; confirmation then score 100%. Retake with one wrong answer, score 67%; history lists both. |
| Assignment | Submit text for Build a grade calculator, edit before grading. |
| Instructor grading | Sign out, sign in as instructor, open submissions, grade new student submission with 95 and feedback. Grade persists. |
| Student grades | Sign back in as student, view assignment and progress pages; grade and feedback visible; grading notification present. |
| Reports | Admin or instructor opens reports; filter course, export CSV, verify rows. Admin can remove enrollment with confirmation. |
| Profile and notifications | Edit name, save, refresh; name persists. Mark notification read or all read; counts update. |
| Responsive and theme | Test at widths 375, 768 and 1440 px; sidebar opens/closes on mobile, tables scroll horizontally, forms readable. Toggle theme and refresh; theme persists. |
| Persistence | Refresh after mutations; session, enrollments and grades remain. Reset demo data; confirmation, logout, original six courses and sample records restored. |
| Build | `npm run build`, then `npm run preview`; verify the same login and course route work in the static bundle. |
