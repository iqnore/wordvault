# WordVault – Personal Vocabulary Manager

WordVault is a personal vocabulary management web application built with React and Vite. It helps users collect, organize, edit, and review English and German vocabulary in a simple and responsive interface.

## Live Demo

https://wordvault-ilpy.netlify.app/

## GitHub Repository

https://github.com/iqnore/wordvault

## Features

- Add English and German vocabulary with translations and example sentences.
- Edit existing vocabulary entries.
- Delete vocabulary entries.
- Mark words as Learned or Learning.
- Search words by vocabulary or meaning.
- Filter words by language and learning status.
- Track vocabulary statistics and learning progress.
- Automatically save vocabulary using browser LocalStorage.
- Export vocabulary as JSON and CSV files.
- Automatically format example sentences with quotation marks.
- Validate required fields before saving.
- Provide feedback when quotation marks are entered manually.
- Responsive interface for desktop and mobile devices.

## Technologies Used

- React
- JavaScript
- Vite
- HTML
- CSS
- Browser LocalStorage
- ESLint
- Git and GitHub
- Netlify

## Installation

Make sure Node.js and npm are installed.

1. Clone the repository:

   ```bash
   git clone https://github.com/iqnore/wordvault.git
   ```

2. Navigate to the project directory:

   ```bash
   cd wordvault
   ```

3. Install dependencies:

   ```bash
   npm install
   ```

4. Start the development server:

   ```bash
   npm run dev
   ```

5. Open the local URL displayed in your terminal.

## Code Quality

Run ESLint to check the project:

```bash
npm run lint
```

## Data Storage

WordVault uses browser LocalStorage to store vocabulary data locally.

No external database or user account is required. Vocabulary remains available after refreshing the page, as long as the browser's site data is not cleared.

Users can also export their vocabulary as JSON or CSV files for backup purposes.

## AI-Assisted Development

ChatGPT was used as an AI development assistant throughout the project for:

- Project planning and feature selection.
- React component and application code generation.
- CSS styling and responsive layout.
- Debugging and troubleshooting.
- Improving user experience and form validation.
- Documentation preparation.

The generated code was integrated into the project, reviewed, tested, and checked using ESLint.

## Project Screenshot

![WordVault application screenshot](screenshots/wordvault.png)

## Future Improvements

- Flashcard-based vocabulary practice.
- Vocabulary import from JSON or CSV files.
- Support for additional languages.
- Daily learning goals.
- Improved vocabulary review system.

## License

This project was created as part of a web development training program.