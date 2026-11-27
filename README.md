# Winc Events

An event management app for the Winc Academy React Advanced project. You can browse, search and filter events, open an event, and add, edit or delete events. The data comes from a local JSON server.

Built with React, React Router, Chakra UI and JSON Server.

## Run

```
npm install
npx json-server@0.17.4 events.json
npm run dev
```

Run JSON Server and the app in two separate terminals. The API runs on http://localhost:3000.

## AI usage

- Official Winc starter: the project setup, `src/components/ui/` and `events.json`.
- Written with an AI assistant (Claude Code):
  - new files: `src/context/EventsContext.jsx`, `src/utils/eventHelpers.js`, `src/components/EventForm.jsx`, `src/components/EventCard.jsx` and `src/pages/AboutPage.jsx`;
  - starter files rewritten: `src/main.jsx`, `src/components/Root.jsx`, `src/components/Navigation.jsx`, `src/pages/EventsPage.jsx` and `src/pages/EventPage.jsx`;
  - small changes to `index.html` (title) and `eslint.config.js`.
- The AI also tested the app in the browser.
