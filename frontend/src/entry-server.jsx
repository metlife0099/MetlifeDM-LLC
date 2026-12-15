import { prerenderToNodeStream } from 'react-dom/static';
import { dehydrate } from '@tanstack/react-query';
import { StaticRouter } from 'react-router';

import AppShell from './AppShell.jsx';
import AppServer from './AppServer.jsx';
import { createQueryClient } from '@/utils/queryClient.js';
import { getPrerenderedDetailRoutes, seedRouteQueries } from '@/ssg/content.js';

const renderApp = async (element) => {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(new Error('React SSG render timed out.')), 30_000);
  timeout.unref();

  try {
    const { prelude, postponed } = await prerenderToNodeStream(element, {
      signal: controller.signal,
      onError(error) {
        console.error('[ssg] React prerender error:', error);
      },
    });
    if (postponed) throw new Error('React SSG left postponed content in the static document.');

    return await new Promise((resolve, reject) => {
      let html = '';
      prelude.setEncoding('utf8');
      prelude.on('data', (chunk) => { html += chunk; });
      prelude.on('end', () => resolve(html));
      prelude.on('error', reject);
    });
  } finally {
    clearTimeout(timeout);
  }
};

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
      AppComponent={AppServer}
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
