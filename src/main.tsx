import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { VendiLocalePage } from './vendi-locale/VendiLocalePage';
import './index.css';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <VendiLocalePage />
  </StrictMode>,
);
