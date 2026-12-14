import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';
import { VendiLocalePage } from './vendi-locale/VendiLocalePage';
import './index.css';

const path = window.location.pathname.replace(/\/+$/, '');
const Page = path.endsWith('/vendi-locale') ? VendiLocalePage : App;

if (import.meta.env.DEV && new URLSearchParams(window.location.search).has('edit')) {
  import('./vendi-locale/textEditor').then((m) => m.startTextEditor());
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Page />
  </StrictMode>,
);
