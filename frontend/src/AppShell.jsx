import { HelmetProvider } from 'react-helmet-async';
import { Provider as ReduxProvider } from 'react-redux';
import { Toaster } from 'react-hot-toast';

import App from './App.jsx';
import { store } from '@/store/index.js';
import QueryProvider from '@/providers/QueryProvider.jsx';
import PublicSettingsProvider from '@/providers/PublicSettingsProvider.jsx';
import SmoothScrollProvider from '@/providers/SmoothScrollProvider.jsx';
import ErrorBoundary from '@/components/ui/ErrorBoundary.jsx';
import ClientOnly from '@/components/utils/ClientOnly.jsx';

export default function AppShell({ RouterComponent, routerProps, queryClient, dehydratedState, helmetContext, AppComponent = App }) {
  const Router = RouterComponent;

  return (
    <ErrorBoundary>
      <HelmetProvider context={helmetContext}>
        <ReduxProvider store={store}>
          <QueryProvider client={queryClient} dehydratedState={dehydratedState}>
            <PublicSettingsProvider>
              <Router {...routerProps}>
                <a href="#main-content" className="skip-link">Skip to main content</a>
                <SmoothScrollProvider>
                  <AppComponent />
                  <ClientOnly>
                    <Toaster
                    position="bottom-center"
                    toastOptions={{
                      style: {
                        background: '#0A1730',
                        color: '#F5F1E8',
                        fontFamily: 'Inter, sans-serif',
                        fontSize: '14px',
                        borderRadius: '4px',
                        padding: '12px 20px',
                      },
                      success: { iconTheme: { primary: '#1547FF', secondary: '#F5F1E8' } },
                      error: { iconTheme: { primary: '#DC2626', secondary: '#F5F1E8' } },
                    }}
                    />
                  </ClientOnly>
                </SmoothScrollProvider>
              </Router>
            </PublicSettingsProvider>
          </QueryProvider>
        </ReduxProvider>
      </HelmetProvider>
    </ErrorBoundary>
  );
}
