# React AI-Assisted Coding – Debugging Assessment

## Scenario
You have joined a product team working on **LearnLoop**, a student learning dashboard.
The UI is already designed, but several parts of the React application are not working
correctly. Your job is to inspect, debug, test and improve the existing frontend.

## Time
60 minutes

## Rules
- Frontend only. Do not build a backend.
- Do not add CRUD functionality.
- Do not replace the entire application with a new project.
- Keep the existing design and component structure wherever possible.
- You may use ChatGPT, Claude, Cursor or another AI coding assistant.
- You are responsible for checking every AI suggestion.
- Do not blindly accept generated code.
- Explain the important bugs you fixed.

## Tasks
1. Run the project and identify errors in the browser and terminal.
2. Fix the course search so it works regardless of uppercase/lowercase input.
3. Fix the Completed only checkbox.
4. Fix the course Continue/Review buttons so clicking a button triggers the correct action only when clicked.
5. Fix the weekly activity chart so bars display the correct heights.
6. Fix the empty-state message when no course matches the filters.
7. Ensure course progress and statistics display correctly.
8. Fix any React warnings, runtime errors or broken interactions you discover.
9. Test the dashboard on a narrow/mobile screen.

## Expected behaviour
- Search filters courses by title.
- Category filters work.
- Completed only shows only courses with 100% progress; unchecked shows courses below 100%.
- Continue/Review buttons respond to clicks, not during rendering.
- Weekly chart bars have visible heights proportional to minutes studied.
- If no courses match, show a helpful empty state.
- Summary cards show accurate values.
- The layout remains usable on mobile.

## Submission
- Submit the corrected project folder.
- Be ready to explain at least 5 bugs you found.
- Mention one AI suggestion you rejected or changed, and explain why.
- Run `npm run build` and make sure it succeeds.

## Setup
```bash
npm install
npm run dev
```

## Suggested time plan
- 0–10 min: Run and inspect the app.
- 10–35 min: Fix React logic and event issues.
- 35–48 min: Fix chart, empty state and UI behaviour.
- 48–55 min: Test edge cases and mobile layout.
- 55–60 min: Build and prepare explanation.
