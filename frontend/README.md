# Torque Flow v2 — web client

Fresh Create React App client (`react-scripts` 5), React 19,
`react-router-dom` 7. Same toolchain as v1, all-new UI.

```bash
npm install
npm start      # dev server on http://localhost:3000
npm test       # jest in watch mode
npm run build  # production bundle into build/
```

The API must be running on `http://localhost:5000` (see `../backend/`).

`package.json` maps `react-router/dom` and bare `react-router` to the
production builds for jest 27 (which ignores `exports` maps and would
otherwise load the development build that needs `TextEncoder`). Browser
builds are unaffected — do not remove while on jest 27.
