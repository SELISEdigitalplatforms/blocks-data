import "./i18n";
import { BlocksAppLayout } from "@seliseblocks/genesis-os";
import {
  attachQueryErrorReporting,
  getRollbar,
  RollbarProvider,
} from "@seliseblocks/genesis-os/observability";
import { NuqsAdapter } from "nuqs/adapters/react-router/v8";
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { RouterProvider } from "react-router/dom";
import { MergeAnnouncementBanner } from "./components/merge-announcement/merge-announcement-banner";
import { Toaster } from "./components/ui-kits/toaster/toaster";
import { TooltipProvider } from "./components/ui-kits/tooltip/tooltip";
import { SERVICE_NAME } from "./constants/service.constant";
import { ThemeProvider } from "./hooks/use-theme";
import "./lib/resolve-env";
import QueryProvider, { getQueryClient } from "./providers/query-provider";
import { router } from "./router";
import "./styles/globals.css";

attachQueryErrorReporting(getQueryClient(), getRollbar({ service: SERVICE_NAME }));

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <RollbarProvider service={SERVICE_NAME}>
      <QueryProvider>
        <ThemeProvider>
          <NuqsAdapter>
            <TooltipProvider>
              <NuqsAdapter>
                <BlocksAppLayout
                  config={{
                    appLogoUrl: {
                      dark: "/blocks-logos/Logo_Black.svg",
                      light: "/blocks-logos/Logo_White.svg",
                    },
                    name: SERVICE_NAME,
                  }}
                >
                  {/* Temporary: Blocks OS merge announcement (until 20 Dec 2026). */}
                  <MergeAnnouncementBanner />
                  <RouterProvider router={router} />
                </BlocksAppLayout>
                <Toaster />
              </NuqsAdapter>
            </TooltipProvider>
          </NuqsAdapter>
        </ThemeProvider>
      </QueryProvider>
    </RollbarProvider>
  </StrictMode>,
);
