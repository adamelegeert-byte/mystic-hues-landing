import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import Nous from "./pages/Nous";
import Contact from "./pages/Contact";
import ProjectPage from "./pages/projets/ProjectPage";
import NotFound from "./pages/NotFound";
import Formation from "./pages/Formation";
import ScrollToTop from "./components/ScrollToTop";
import SuiviPages from "./components/SuiviPages";
import { LanguageProvider } from "./i18n/LanguageContext";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <LanguageProvider>
        <BrowserRouter>
          <ScrollToTop />
          <SuiviPages />
          <Routes>
            <Route path="/" element={<Index />} />
            <Route path="/nous" element={<Nous />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/projets/:slug" element={<ProjectPage />} />
            <Route path="/formation" element={<Formation />} />

            {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </LanguageProvider>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
