import { PassThrough } from 'node:stream';
import { renderToPipeableStream } from 'react-dom/server';
import { dehydrate } from '@tanstack/react-query';
import { StaticRouter } from 'react-router';

import AppShell from './AppShell.jsx';
import { createQueryClient } from '@/utils/queryClient.js';
import { getPrerenderedDetailRoutes, seedRouteQueries } from '@/ssg/content.js';

const renderApp = (element) => new Promise((resolve, reject) => {
  let html = '';
  let settled = false;
  const output = new PassThrough();
  output.setEncoding('utf8');
  output.on('data', (chunk) => { html += chunk; });
  output.on('end', () => {
    if (!settled) {
      settled = true;
      resolve(html);
    }
  });
  output.on('error', reject);

  const stream = renderToPipeableStream(element, {
    onAllReady() {
      stream.pipe(output);
    },
    onShellError(error) {
      if (!settled) {
        settled = true;
        reject(error);
      }
    },
    onError(error) {
      if (!settled) console.error('[ssg] React render error:', error);
    },
  });

  setTimeout(() => {
    if (!settled) {
      stream.abort();
      settled = true;
      reject(new Error('React SSG render timed out.'));
    }
  }, 30_000).unref();
});

export const renderRoute = async (route) => {
  const queryClient = createQueryClient();
  const dataSources = await seedRouteQueries(queryClient, route);
  const helmetContext = {};
  const body = await renderApp(
    <AppShell
      RouterComponent={StaticRouter}
      routerProps={{ location: route }}
      queryClient={queryClient}
      helmetContext={helmetContext}
    />
  );
  const dehydratedState = dehydrate(queryClient);
  const helmet = helmetContext.helmet;
  const head = [
    helmet?.title?.toString(),
    helmet?.meta?.toString(),
    helmet?.link?.toString(),
    helmet?.script?.toString(),
  ].filter(Boolean).join('\n');
  queryClient.clear();

  return { body, head, dehydratedState, dataSources };
};

export { getPrerenderedDetailRoutes };
