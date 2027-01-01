import '../styles/globals.css';
import type { AppProps } from 'next/app';
import { useState, useEffect } from 'react';
import { useRouter } from 'next/router';
import { createPagesBrowserClient } from '@supabase/auth-helpers-nextjs';
import { SessionContextProvider } from '@supabase/auth-helpers-react';
import { Toaster } from 'react-hot-toast';
import Layout from '../components/layout/Layout';
import AdminLayout from '../components/layout/AdminLayout';
import AnalyticsTracker from '../components/common/AnalyticsTracker';
import { AuthErrorBoundary } from '../components/common/AuthErrorBoundary';
import { Space_Grotesk, Playfair_Display } from 'next/font/google';
import { detectSessionConflicts, clearSessionConflicts } from '../lib/sessionManager';

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  display: 'swap',
  preload: true,
  variable: '--font-sans',
});

const playfairDisplay = Playfair_Display({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  display: 'swap',
  preload: true,
  variable: '--font-serif',
});

export default function App({ Component, pageProps, router }: AppProps) {
  const [supabaseClient] = useState(() => createPagesBrowserClient());
  const [sessionConflictResolved, setSessionConflictResolved] = useState(false);

  // Check route types
  const isAdminRoute = router.pathname.startsWith('/admin');
  const isAdminLoginRoute = router.pathname === '/admin/login';
  const requiresSessionGate =
    router.pathname.startsWith('/admin') ||
    router.pathname.startsWith('/dashboard') ||
    router.pathname.startsWith('/profile') ||
    router.pathname.startsWith('/auth');

  useEffect(() => {
    // Check for and clear session conflicts on app start
    const handleSessionConflicts = async () => {
      try {
        const hasConflict = await detectSessionConflicts();
        if (hasConflict) {
          await clearSessionConflicts();
          setSessionConflictResolved(true);
        } else {
          setSessionConflictResolved(true);
        }
      } catch (error) {
        console.error('Error handling session conflicts:', error);
        // If there's an error, clear everything to be safe
        await clearSessionConflicts();
        setSessionConflictResolved(true);
      }
    };

    handleSessionConflicts();

    // Listen for auth state changes and handle conflicts
    const { data: { subscription } } = supabaseClient.auth.onAuthStateChange(
      async (event, session) => {
        if (event === 'SIGNED_OUT') {
          // Clear any remaining session data
          await clearSessionConflicts();
        }
      }
    );

    return () => {
      subscription.unsubscribe();
    };
  }, [supabaseClient]);

  // Only block authenticated routes while session conflicts are resolved.
  // Public marketing pages must render their full content and <Head> on the server.
  if (requiresSessionGate && !sessionConflictResolved) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-2 text-gray-600">Initializing session...</p>
        </div>
      </div>
    );
  }

  // Render admin app separately
  if (isAdminRoute) {
    // Admin login page - render without AdminLayout
    if (isAdminLoginRoute) {
      return (
        <div className={`${spaceGrotesk.variable} ${playfairDisplay.variable} ${spaceGrotesk.className}`}>
          <AuthErrorBoundary>
            <SessionContextProvider
              supabaseClient={supabaseClient}
              initialSession={pageProps.initialSession}
            >
              <Component {...pageProps} />
              <Toaster position="top-right" />
            </SessionContextProvider>
          </AuthErrorBoundary>
        </div>
      );
    }

    // Other admin pages - render with AdminLayout
    return (
      <div className={`${spaceGrotesk.variable} ${playfairDisplay.variable} ${spaceGrotesk.className}`}>
        <AuthErrorBoundary>
          <SessionContextProvider
            supabaseClient={supabaseClient}
            initialSession={pageProps.initialSession}
          >
            <AdminLayout>
              <Component {...pageProps} />
              <Toaster position="top-right" />
            </AdminLayout>
          </SessionContextProvider>
        </AuthErrorBoundary>
      </div>
    );
  }

  // Render public app
  return (
    <div className={`${spaceGrotesk.variable} ${playfairDisplay.variable} ${spaceGrotesk.className}`}>
      <AuthErrorBoundary>
        <SessionContextProvider
          supabaseClient={supabaseClient}
          initialSession={pageProps.initialSession}
        >
          <Layout>
            <AnalyticsTracker />
            <Component {...pageProps} />
            <Toaster position="top-right" />
          </Layout>
        </SessionContextProvider>
      </AuthErrorBoundary>
    </div>
  );
}