import { StrictMode } from 'react';
import { renderToString } from 'react-dom/server';
import App from './App.jsx';
import { getSeoForPath, buildStructuredData } from './data/seo.js';
import { GUIDE_ROUTES } from './data/guides.js';

export const ALL_ROUTES = ['/', ...GUIDE_ROUTES.map((g) => g.path)];

export function renderRoute(pathname) {
  const html = renderToString(
    <StrictMode>
      <App initialPath={pathname} />
    </StrictMode>,
  );

  return {
    html,
    seo: getSeoForPath(pathname),
    structuredData: buildStructuredData(pathname),
  };
}
