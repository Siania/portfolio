import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import './index.css'
import App from './App.jsx'

const basename = typeof window !== 'undefined' && window.location.pathname.startsWith('/portfolio') ? '/portfolio' : '';

const app = (
  <StrictMode>
    <BrowserRouter basename={basename}>
      <App />
    </BrowserRouter>
  </StrictMode>
);

const rootEl = document.getElementById('root');
// Pages are pre-rendered at build time (scripts/prerender.mjs); hydrate when markup is present.
if (rootEl.hasChildNodes()) hydrateRoot(rootEl, app);
else createRoot(rootEl).render(app);
