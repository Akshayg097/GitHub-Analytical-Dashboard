# GitHub Analytical Dashboard

A clean, responsive GitHub profile analytics dashboard built with React, TypeScript, Vite, and Tailwind CSS. Search for any GitHub username to view profile details and recently updated repositories.

**Live demo:** https://git-hub-analytical-dashboard.vercel.app

## Features

- Search GitHub profiles by username
- View profile image, bio, location, account age, followers, and following
- Browse the user's 12 most recently updated repositories
- Track and quickly revisit the five most recent searches
- Clear search history from local storage
- Responsive dark interface with loading skeletons and error states
- Direct links to GitHub profiles and repositories

## Tech Stack

- React 19
- TypeScript
- Vite 8
- Tailwind CSS 4
- Oxlint
- GitHub REST API

## Getting Started

### Prerequisites

- Node.js 20 or newer
- npm

### Installation

```bash
git clone https://github.com/Akshayg097/GitHub-Analytical-Dashboard.git
cd GitHub-Analytical-Dashboard
npm install
```

### Run Locally

```bash
npm run dev
```

Open the local URL shown by Vite, typically `http://localhost:5173`.

### Build for Production

```bash
npm run build
```

To preview the production build:

```bash
npm run preview
```

## Usage

1. Enter a GitHub username in the search field.
2. Submit the form to fetch the profile and repositories.
3. Select a username from the recent-search list to inspect it again.
4. Use the clear button to remove saved search history.

## Project Structure

```text
.
├── public/                  # Static public assets
├── src/
│   ├── components/          # Dashboard UI components
│   ├── assets/              # Application assets
│   ├── App.jsx              # Main application and GitHub API logic
│   ├── index.css            # Global styles
│   └── main.tsx             # React entry point
├── index.html
├── package.json
├── vite.config.ts
└── tsconfig.json
```

## API and Rate Limits

The dashboard uses GitHub's public REST API. Unauthenticated requests are subject to GitHub's IP-based rate limits. If the limit is reached, the app displays a message asking you to try again later.

## Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Vite development server |
| `npm run build` | Type-check and create a production build |
| `npm run lint` | Run Oxlint |
| `npm run preview` | Preview the production build locally |

## Contributing

Contributions are welcome.

1. Fork the repository.
2. Create a feature branch.
3. Commit your changes.
4. Open a pull request.

## License

No license has been specified for this project.
