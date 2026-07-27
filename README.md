# Flow — Task Manager
**Rhombix Technologies | Web Development Internship — Task 2 (Month 1)**

A to-do list app with a clean, modern, app-style UI (inspired by mobile task-manager apps like Google Tasks / Todoist). Lets users add, edit, and delete tasks. Built with plain HTML, CSS, and JavaScript — tasks persist in the browser's `localStorage`, so nothing is lost on refresh.

## Features
- **Add** a task by typing and pressing Enter or tapping the `+` button
- **Edit** a task inline — double-click the text (or tap the pencil icon), then Enter to save, Escape to cancel
- **Delete** a task with the trash icon
- **Mark done / undone** by clicking the checkbox
- **Live progress ring** showing % of tasks completed
- **Pending / Completed** stat pills
- **Filter** by All / Active / Completed
- **Clear completed** tasks in one tap
- Fully responsive, keyboard accessible, respects reduced-motion preference

## Tech Stack
- HTML5
- CSS3 (no framework)
- Vanilla JavaScript (no build step, no dependencies)
- Browser `localStorage` for persistence

## Run it
No installation needed — it's static files.

1. Download / clone this repo (keep all three files in the same folder)
2. Open `index.html` directly in any browser

That's it — no server, no npm install.

## Project Structure
```
RhombixTechnologies_Tasks/
├── index.html   (markup)
├── style.css    (all styling)
└── script.js    (app logic — add/edit/delete/filter, localStorage)
```

---
Submitted as part of the Rhombix Technologies Web Development Internship, Month 1.