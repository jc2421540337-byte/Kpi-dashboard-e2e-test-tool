# KPI Dashboard E2E Testing (Cypress)

This project demonstrates end-to-end (E2E) and API testing for a full-stack KPI dashboard application using Cypress.

## Overview

The goal of this project is to simulate real-world QA practices by testing both the frontend UI and backend API of a KPI dashboard system built with React and Flask.

## Test Coverage

### UI Testing
- Validate dashboard page loads correctly
- Verify KPI cards (Total Cost, Productivity, Records)
- Test navigation between Dashboard and Manage tabs
- Validate form input and record creation

### API Testing
- Test GET /api/kpi endpoint
- Test POST /api/kpi (create new record)
- Validate response structure and status codes

### End-to-End Scenarios
- User navigates to dashboard
- Adds a new KPI record
- Verifies data is updated in UI

## Tech Stack

- Cypress (E2E & API testing)
- JavaScript
- React (Frontend)
- Flask (Backend API)

## Project Structure
cypress/
e2e/
    dashboard.cy.js
    api.cy.js
fixtures/
support/


## How to Run

1. Install dependencies  
    > npm install

2. Start frontend and backend servers  

3. Run Cypress
    > npx cypress open


## Key Learnings

- Built automated test cases for UI and API layers  
- Practiced real-world QA workflows including test design and validation  
- Improved debugging and issue identification across full-stack applications  

---

This project reflects hands-on experience with test automation, API validation, and end-to-end testing workflows.