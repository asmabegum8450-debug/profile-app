# User Profile Nested State Assignment

This React application demonstrates how to update nested objects in React state using the spread syntax and functional state updates.

## Features

- Initializes a `userProfile` object with nested address data.
- Allows users to update street, city, and country.
- Uses immutable state updates with the spread operator at both object levels.
- Displays the current user profile after updates.
- Includes simple validation for empty input fields.

## How to Run

```bash
npm install
npm run dev
```

Open the local URL shown in the terminal, usually:

```bash
http://localhost:5173/
```

## Main File

The main assignment component is located at:

```bash
src/UserProfile.jsx
```

## Test Cases

### Normal Test Cases

1. Update street from `123 Main Street` to `456 Oak Avenue` and verify the displayed street changes.
2. Update city from `San Jose` to `Fremont` and verify the displayed city changes.
3. Update country from `United States` to `Canada` and verify the displayed country changes.

### Edge Test Cases

1. Leave the street field empty and click Update Address. The app shows a message and does not save the empty address.
2. Leave the city field empty and click Update Address. The app shows a message and does not save the empty address.
3. Enter spaces only in an input field and click Update Address. The app trims the input and prevents invalid updates.

## React Concepts Used

- `useState`
- Controlled form inputs
- Functional state updates
- Spread syntax
- Immutable nested object updates
