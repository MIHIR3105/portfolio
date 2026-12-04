/** Entry point: mounts <App /> and flags the document with `.js` so scroll-reveal styles only apply when JavaScript runs. */
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';
import './styles/tokens.css';
import './styles/base.css';
import './components/layout/layout.css';

// Marks the document as JS-enabled so entrance animations only hide content when they can also reveal it.
document.documentElement.classList.add('js');

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
