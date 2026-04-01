# Financial Activity Dashboard

A frontend-only financial dashboard built with React and CSS for tracking summary information, transactions, spending patterns, and simple insights.

## Overview

This project was created as an evaluation assignment to demonstrate:

- UI design decisions
- responsive layout
- transaction management
- basic role-based UI behavior
- clean state handling
- component-based code structure

The dashboard is designed to help users:

- view an overall financial summary
- explore transactions
- understand basic spending behavior

## Features

### Dashboard Overview

- Summary cards for `Total Balance`, `Income`, and `Expenses`
- Time-based balance trend chart
- Categorical spending breakdown chart

### Transactions Section

- Transaction list with:
  - date
  - category
  - type
  - amount
- Search by category or type
- Filter by type
- Filter by category
- Sort by newest, oldest, highest, or lowest
- Group by category or type
- Export visible transactions as CSV or JSON

### Basic Role-Based UI

- `Viewer` can view data only
- `Admin` can add and edit transactions
- Role switching is demonstrated on the frontend

### Insights Section

- Highest spending category
- Monthly comparison
- Income vs expense observation

### Additional Enhancements

- Dark mode toggle
- Local storage persistence
- Mock API loading simulation
- Empty states for missing data
- Responsive layout for different screen sizes

## Tech Stack

- React
- Create React App
- Plain CSS
- React Context + `useReducer`

## State Management

State is managed centrally using `Context` and `useReducer`.

Handled state includes:

- transactions
- selected role
- selected theme
- filters
- grouped/visible transactions
- loading state

This keeps the UI predictable and avoids scattered local state across multiple sections.

## Project Structure

```text
src/
  components/
    BalanceTrendChart.jsx
    EmptyPanel.jsx
    HeroSection.jsx
    InsightsSection.jsx
    LoadingPanel.jsx
    SpendingBreakdownChart.jsx
    SummaryCard.jsx
    TransactionsSection.jsx
  data/
    dashboard-data.js
  App.jsx
  dashboard-context.jsx
  index.jsx
  mock-api.js
  styles.css

public/
  index.html

package.json
README.md
```

## Setup

Install dependencies:

```bash
npm install
```

Run the project:

```bash
npm start
```

Create a production build:

```bash
npm run build
```

## Approach

The goal was to keep the interface simple, clear, and easy to explain.

Key decisions:

- Used a clean card-based layout for readability
- Kept the top section focused on summary information
- Used plain CSS with mostly flex and grid for layout
- Simulated RBAC only in the frontend, since backend logic was not required
- Centralized shared state instead of adding external state libraries
- Split the code into reusable components to improve maintainability

## Assumptions

- Data is mock data for demonstration only
- This is a frontend-only implementation
- Role permissions are simulated in the UI
- Export uses the currently visible filtered transactions

## Edge Cases Handled

- No trend data
- No category data
- No matching transactions after filtering
- Not enough data for insights
- Loading state before mock data is available
- Persistent restore from local storage

## Evaluation Alignment

This project was built to match the evaluation criteria:

- `Design and Creativity`: clean visual hierarchy and readable layout
- `Responsiveness`: adaptive layout across smaller and larger screens
- `Functionality`: dashboard, transactions, insights, filters, RBAC demo
- `User Experience`: clear controls, empty states, loading feedback
- `Technical Quality`: modular files, reusable components, centralized state
- `State Management Approach`: Context + reducer with derived UI data
- `Documentation`: setup, structure, features, and approach documented here
- `Attention to Detail`: dark mode, exports, persistence, and empty states

## Final Note

This project is intentionally practical rather than overengineered. The focus is on showing a clear problem-solving approach and turning a product brief into a working, polished interface.
