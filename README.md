# Hyrule Compendium Web App

A modern, multi-page front-end application displaying data from the Hyrule Compendium API. Built with vanilla JavaScript Web Components and CSS variables.

## Deployed Application
**[Insert Deployment URL Here]**

## Features
- **Custom Web Components**: `<app-header>`, `<app-button>`, `<entry-card>`.
- **Dynamic Content**: Fetches live data from the Hyrule Compendium API.
- **Modern UI**: Dark theme, glassmorphism header, and interactive card grid.
- **Shadow DOM**: Encapsulated styling for all components.

## Setup & Running
1.  Clone the repository.
2.  Install dependencies:
    ```bash
    npm install
    ```
3.  Start the development server:
    ```bash
    npm start
    ```
4.  Build for production:
    ```bash
    npm run build
    ```

## Project Structure
- `src/index.html`: Home page.
- `src/category.html`: Category details page.
- `src/css/styles.css`: Global styles.
- `src/js/components/`: Web components.
- `src/js/main.js`: Home page logic.
- `src/js/category.js`: Category page logic.
