import {
  QueryCache,
  QueryClient,
  QueryClientProvider,
} from "@tanstack/react-query";
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { toast, Toaster } from "sonner";

import { ErrorBoundary } from "@/components/ErrorBoundary";
import { I18nProvider } from "@/i18n/components/I18nProvider";
import AuthProvider from "@/providers/AuthProvider";

import App from "./App";
import { translateError } from "./helpers";
import i18next from "./i18n"; // Initialize i18next before rendering
import "./index.css";
import { GraphqlErrorCustomParams } from "./types";

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: Infinity,
      refetchOnWindowFocus: false,
      retry: false,
    },
  },
  queryCache: new QueryCache({
    onError: (error) => {
      const { i18nKey, params } = translateError(
        error as GraphqlErrorCustomParams,
      );
      toast.error(i18next.t(i18nKey, params));
    },
  }),
});

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <I18nProvider>
      <ErrorBoundary>
        <QueryClientProvider client={queryClient}>
          <AuthProvider>
            <App />
            <Toaster position="top-center" richColors />
          </AuthProvider>
        </QueryClientProvider>
      </ErrorBoundary>
    </I18nProvider>
  </StrictMode>,
);
