import { Suspense, lazy } from "react";
import { Switch, Route, Redirect, useLocation } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { AppProvider, useApp } from "@/context/AppContext";
import ApartmentPage from "@/pages/ApartmentPage";
import MenuPage from "@/pages/MenuPage";
const TransportPageWrapper = lazy(() => import("@/pages/TransportPageWrapper"));
const CheckinPageWrapper = lazy(() => import("@/pages/CheckinPageWrapper"));
const WifiPageWrapper = lazy(() => import("@/pages/WifiPageWrapper"));
const TourismPageWrapper = lazy(() => import("@/pages/TourismPageWrapper"));
const EventsPageWrapper = lazy(() => import("@/pages/EventsPageWrapper"));
const ContactPageWrapper = lazy(() => import("@/pages/ContactPageWrapper"));
const AudioguidesPageWrapper = lazy(() => import("@/pages/AudioguidesPageWrapper"));
const ArrivalPageWrapper = lazy(() => import("@/pages/ArrivalPageWrapper"));
const InvoicePage = lazy(() => import("@/pages/InvoicePage"));
import NotFound from "@/pages/not-found";

// Precarga en segundo plano las secciones clave para que funcionen sin conexión.
export const preloadSections = () => {
  import("@/pages/CheckinPageWrapper"); import("@/pages/WifiPageWrapper");
  import("@/pages/ContactPageWrapper"); import("@/pages/TransportPageWrapper");
  import("@/pages/TourismPageWrapper");
};

function AppRoutes() {
  const { apartment } = useApp();

  return (
    <Suspense fallback={<div className="min-h-[100dvh] flex items-center justify-center"><div className="w-8 h-8 rounded-full border-4 border-primary/30 border-t-primary animate-spin" /></div>}>
    <Switch>
      <Route path="/">
        {apartment ? <Redirect to="/menu" /> : <ApartmentPage />}
      </Route>
      <Route path="/menu" component={MenuPage} />
      <Route path="/transport" component={TransportPageWrapper} />
      <Route path="/checkin" component={CheckinPageWrapper} />
      <Route path="/wifi" component={WifiPageWrapper} />
      <Route path="/tourism" component={TourismPageWrapper} />
      <Route path="/events" component={EventsPageWrapper} />
      <Route path="/contact" component={ContactPageWrapper} />
      <Route path="/audioguias" component={AudioguidesPageWrapper} />
      <Route path="/llegada" component={ArrivalPageWrapper} />
      <Route path="/factura" component={InvoicePage} />
      <Route component={NotFound} />
    </Switch>
    </Suspense>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <AppProvider>
          <AppRoutes />
        </AppProvider>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
