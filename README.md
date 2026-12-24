# ImportHub website

React 19, Vite, Tailwind CSS and Firebase Auth. It talks to the [ImportHub API](https://github.com/MSabbirHossen/export-import-project/tree/main/backend).

Live site: https://import-export-hub-client.vercel.app

```bash
npm install
cp .env.example .env.local
npm run dev
```

| Command | What it does |
| --- | --- |
| `npm run dev` | http://localhost:5173 |
| `npm run build` | Production build in `dist/` |
| `npm run lint` | ESLint |
| `npm test` | Unit tests |

To develop without real accounts, run the Firebase Auth emulator and set `VITE_FIREBASE_AUTH_EMULATOR`. The API then needs `FIREBASE_AUTH_EMULATOR_HOST=127.0.0.1:9099` and the same project ID.

## Design

- Colours are variables at the top of `src/index.css`, one set per theme. Green is for actions, yellow for attention, red for cancelling and errors.
- Archivo is the only typeface: wide for headings, normal for text, narrow for container markings.
- The container look (`.container-box`) belongs to the home page and to products without a photo. Everything else stays plain.
- `vercel.json` holds the security headers. A new outside service must be added to its `Content-Security-Policy`.
