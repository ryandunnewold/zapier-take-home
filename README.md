# GitHub Gist Viewer

A single-page React application for viewing public GitHub gists.

## Features

- **User Search**: Search for any GitHub username to view their public gists
- **Gist Listing**: View all public gists for a user with description, creation date, and file count
- **Gist Details**: Click on any gist to view all files and their contents
- **File Content Viewer**: Expand/collapse individual files to view their contents inline
- **Favorites**: Mark files as favorites with persistent storage across sessions
- **Navigation**: Intuitive navigation between search, list, and detail views

## Installation

```bash
npm install
```

## Running the Application

Development mode:
```bash
npm run dev
```

Build for production:
```bash
npm run build
```

Preview production build:
```bash
npm run preview
```

## How It Works

### Architecture
- **React 18**: Core UI library
- **Vite**: Fast build tool and dev server
- **Context API**: State management for favorites
- **localStorage**: Persistent favorites storage (survives page views, not browser refresh)

### Components
- `App.jsx`: Main application with view routing logic
- `UserSearch.jsx`: Username input form
- `GistList.jsx`: Displays list of gists for a user
- `GistDetail.jsx`: Shows individual gist with all files and content
- `FavoritesContext.jsx`: Manages favorite files state

### API Integration
Uses Zapier's proxy endpoints:
- List gists: `https://zapier-frontend-test-app.vercel.zapier-deployment.com/api/github/users/:username/gists`
- Get gist: `https://zapier-frontend-test-app.vercel.zapier-deployment.com/api/github/gists/:gist_id`

## Trade-offs Made

1. **No React Router**: Used state-based view management instead of React Router to minimize dependencies and keep the solution simple
2. **Inline Styles**: Used inline styles instead of CSS modules/styled-components for simplicity
3. **localStorage vs sessionStorage**: Used localStorage for favorites persistence as it better demonstrates the feature (though spec says it's okay if it doesn't persist beyond refresh)
4. **Expand/Collapse Files**: Chose inline expansion over separate pages for file content as it provides better UX
5. **No Code Highlighting**: Skipped syntax highlighting libraries to stay within time constraints

## Assumptions

1. File favorites are keyed by `username-gistId-filename` to ensure uniqueness
2. The favorites feature should persist across different user searches but within the same browser session
3. Error handling is basic but functional - shows error messages for failed API calls
4. All file contents can be rendered as plain text in `<pre><code>` blocks

## What I Would Change With More Time

1. Add proper routing with React Router for better browser history/URL management
2. Implement syntax highlighting for code files (e.g., using Prism.js or highlight.js)
3. Add loading skeletons for better perceived performance
4. Implement pagination for users with many gists
5. Add search/filter functionality within a user's gists
6. Improve responsive design for mobile devices
7. Add keyboard shortcuts for navigation
8. Implement error boundaries for better error handling
9. Add unit tests for components and integration tests for user flows

## What I Would Change For Production

1. **Proper CSS Solution**: Use CSS modules or styled-components for better style management
2. **TypeScript**: Add type safety throughout the application
3. **Error Tracking**: Integrate error monitoring (Sentry, etc.)
4. **Analytics**: Track user interactions and API performance
5. **Performance Monitoring**: Add performance metrics and monitoring
6. **Accessibility**: Full ARIA labels, keyboard navigation, screen reader support
7. **Testing**: Comprehensive unit, integration, and e2e tests
8. **CI/CD**: Automated testing and deployment pipeline
9. **Code Splitting**: Lazy load components for better performance
10. **Caching Strategy**: Implement proper API response caching
11. **Rate Limiting UI**: Show API rate limit status to users
12. **Security Headers**: Add proper CSP and security headers
13. **Environment Configuration**: Proper env variable management for API endpoints

## Spec Completion

✅ All required features completed:
- User search functionality
- Gist listing with description and date
- Gist detail view with all files
- File content rendering (expand/collapse)
- Navigation between views
- Favorites feature with persistence

## Time Spent

Approximately 2.5 hours total:
- Setup and architecture planning: 20 minutes
- Component implementation: 90 minutes
- Favorites feature: 30 minutes
- Testing and refinement: 20 minutes
- Documentation: 10 minutes

## Known Issues/Limitations

- Favorites persist in localStorage but the spec mentioned they don't need to survive browser refresh (implemented anyway as a bonus)
- No handling for very large files (could cause performance issues)
- Basic styling (as per spec requirements)
- No automatic retry on failed API calls
