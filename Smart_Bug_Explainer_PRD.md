# Product Requirements Document (PRD)

**Project Title:** Smart Bug Explainer
**Category:** Vanilla JS & Node.js - AI Frontend/Backend Utilities
**Target Audience:** Junior Developers, Students.

## 1. Executive Summary & Objective
Cryptic error messages (like React's "Cannot read properties of undefined (reading 'map')") are terrifying to beginners. The "Smart Bug Explainer" is a UI where a user pastes their stack trace and the code snippet causing it. The AI explains the error in plain English and provides the exact code correction needed to fix it.

## 2. Core Features & Capabilities
- **Dual Input UI:** Separate text areas for "Stack Trace" and "Source Code".
- **ELI5 Explanation:** The LLM is instructed to use the "Explain Like I'm 5" framework, avoiding overly dense technical jargon.
- **Code Diff Output:** Displays the fixed code using a visual diff (red for old, green for new) built with Vanilla JS CSS classes.

## 3. Technical Specifications & Architecture
- **Language:** HTML, CSS, Vanilla JS, Node.js.
- **Paradigm:** Developer Tool API.
- **Dependencies (Backend):** `express`, `openai`.

### 3.1 Required Directory Structure
```text
Smart_Bug_Explainer/
├── Smart_Bug_Explainer_PRD.md
├── README.md
├── package.json
├── .gitignore
├── LICENSE
├── src/
│   ├── index.js
│   ├── public/
│   │   ├── index.html
│   │   ├── style.css
│   │   └── app.js
└── tests/
    └── test.js
```

## 4. Organic Git & Anti-Bot Strategy
- **README Style:** "Developer Education" style.
- **Commit Strategy (Backdating Script):**
  - **Commit 1:** Message: `Init Smart Bug Explainer`.
  - **Commit 2:** Message: `Add dual-pane input UI for stack traces`.
  - **Commit 3:** Message: `Add LLM prompt for ELI5 debugging`.

## 5. Security & Edge Cases
- **Secret Leaks:** Developers often accidentally paste environment variables or API keys when copying their code. The frontend MUST run a basic regex to warn the user if a string looks like an API key before sending the payload to the backend.
