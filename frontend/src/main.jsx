import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import AppShell from './AppShell.jsx';

import './index.css';

const rootElement = document.getElementById('root');
const stateElement = document.getElementById('__REACT_QUERY_STATE__');
let dehydratedState;
try {
  dehydratedState = stateElement?.textContent ? JSON.parse(stateElement.textContent) : undefined;
} catch {
  dehydratedState = undefined;
}

const app = (
  <StrictMode>
    <AppShell RouterComponent={BrowserRouter} dehydratedState={dehydratedState} />
  </StrictMode>
);

if (rootElement.hasChildNodes() && rootElement.dataset.prerendered !== undefined) {
  hydrateRoot(rootElement, app);
} else {
  createRoot(rootElement).render(app);
}
