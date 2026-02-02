React Hooks Assignment – UI Logic & State Management

A single-page React application that demonstrates advanced usage of React Hooks, UI logic, localStorage persistence, real-time UI updates and modular component design — styled using Tailwind CSS with a modern gradient + glass UI.

--> Tech Stack

React.js (Vite)

JavaScript (ES6+)

Tailwind CSS

HTML (JSX)

LocalStorage API

--> Project Objective

This project is designed to demonstrate practical frontend skills including:

State management using useState

Side-effects using useEffect

Controlled forms and validation

Dynamic UI updates

Persistent data handling using LocalStorage

Component based and modular architecture

-->  FEATURES

This project contains 5 independent tasks:

Enhanced Todo Application

User Form with Validation

Multi-Input Progress Bar

Advanced Countdown Timer

Live Search with Highlighting

All components are styled using Tailwind CSS and displayed on a centered gradient layout.

🗂️ Folder Structure
src/
├── components/
│   ├── Todo/
│   │   ├── TodoApp.jsx
│   │   ├── TodoItem.jsx
│   │   └── FilterControls.jsx
│   ├── Forms/
│   │   └── UserForm.jsx
│   ├── Progress/
│   │   └── MultiProgressBar.jsx
│   ├── Timer/
│   │   └── CountdownTimer.jsx
│   └── Search/
│       └── SearchList.jsx
│
├── hooks/
│   └── useLocalStorage.js
│
├── App.jsx
└── main.jsx

⚙️ Installation & Setup
Step 1 – Create project
npm create vite@latest my-assignment -- --template react
cd my-assignment

Step 2 – Install dependencies
npm install

Step 3 – Setup Tailwind CSS

Follow the official Tailwind CSS Vite guide and ensure index.css contains:

@tailwind base;
@tailwind components;
@tailwind utilities;

Step 4 – Run the project
npm run dev

🧠 Task-wise Explanation
✅ Task 1 – Enhanced Todo App
WHAT

A todo application where users can:

add tasks

assign priority

mark tasks as completed

filter tasks (all / active / completed)

persist tasks in browser storage

WHY

This task demonstrates:

array based state management

immutable updates

derived state using filters

custom hook usage

reusable child components

REAL USE

Used in:

task management systems

project tracking tools

admin dashboards

✅ Task 2 – User Form with Validation
WHAT

A controlled user registration form with:

name, email and password fields

inline validation

show / hide password feature

WHY

This demonstrates:

single object state for forms

reusable change handler

inline error handling

conditional UI rendering

REAL USE

Used in:

registration forms

login systems

profile edit pages

✅ Task 3 – Multi-Input Progress Bar
WHAT

Multiple slider inputs that control:

individual progress bars

one main bar calculated as average of all inputs

WHY

This demonstrates:

array based state

rendering dynamic UI using .map()

derived values instead of redundant state

conditional styling using Tailwind classes

REAL USE

Used in:

skill rating dashboards

performance trackers

assessment systems

✅ Task 4 – Advanced Countdown Timer
WHAT

A high precision countdown timer that:

supports start, pause, resume and reset

continues correctly after page refresh

stores timer state in localStorage

WHY

This demonstrates:

proper use of useEffect

side-effect cleanup

accurate time calculation using timestamps

persistence logic

REAL USE

Used in:

online exams

coding tests

quiz platforms

OTP timers

✅ Task 5 – Live Search with Highlighting
WHAT

A live search input that:

filters results in real time

highlights matched characters

shows dynamic result count

WHY

This demonstrates:

controlled input handling

string manipulation using regex

dynamic JSX rendering

conditional UI updates

REAL USE

Used in:

contact search

product search

employee directories

Custom Hook – useLocalStorage
WHAT

A reusable hook that stores React state into browser localStorage.

WHY

It avoids repeated useEffect + localStorage logic in multiple components.

REAL USE

Used whenever persistent UI state is required such as:

saved todos

timers

preferences

🎨 UI & Styling

Built using Tailwind CSS

Global gradient background

Glass-morphism styled cards

Fully centered layout

Responsive container widths

Conditional Tailwind classes for dynamic states

--> Key React Concepts Used

useState

useEffect

Controlled components

Custom hooks

Derived state

Conditional rendering

Component composition

Side-effect cleanup

--> Conclusion

This project focuses on:

real-world UI logic

clean React architecture

interview-ready coding practices

modern Tailwind UI styling

It is suitable as a frontend portfolio project for fresher and junior React roles.

--> Author

Manoj Kumar (Manu)
Frontend Developer – React.js