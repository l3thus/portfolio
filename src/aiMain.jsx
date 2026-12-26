import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import AiPortal from './components/AiPortal';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <AiPortal />
  </StrictMode>
);
