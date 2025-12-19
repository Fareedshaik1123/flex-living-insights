import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import PropertyPage from "./pages/PropertyPage";
import NotFound from "./pages/NotFound";
import Reviews from "./pages/Reviews";
import GoogleInsights from "./pages/GoogleInsights";
import Sidebar from "./components/Sidebar";
import TopNav from "./components/TopNav";
import HeaderContext, { HeaderState } from "./lib/headerContext";
import { useState } from "react";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <HeaderWrapper>
          <Sidebar />
          <div className="flex-1 pt-24 md:pt-20 md:ml-64 min-h-screen">
            <Routes>
              <Route path="/" element={<Index />} />
              <Route path="/reviews" element={<Reviews />} />
              <Route path="/google-insights" element={<GoogleInsights />} />
              <Route path="/property/:propertyId" element={<PropertyPage />} />
              {/* ADD ALL CUSTOM ROUTS ABOVE THE CATCH-ALL "*" ROUTE */}
              <Route path="*" element={<NotFound />} />
            </Routes>
          </div>
        </HeaderWrapper>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;

function HeaderWrapper({ children }: { children: any }) {
  const [headerState, setHeaderState] = useState<HeaderState>({});

  return (
    <HeaderContext.Provider value={{ setHeader: setHeaderState }}>
      <TopNav
        onSync={headerState.onSync}
        isSyncing={headerState.isSyncing}
        lastSynced={headerState.lastSynced}
      />
      {children}
    </HeaderContext.Provider>
  );
}
