import { lazy, Suspense } from "react";
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { ThemeProvider } from "next-themes";
import { Provider as ReduxProvider } from "react-redux";
import { store } from "./store/store";
import Navigation from "./components/Navigation";
import Home from "./pages/Home";
import About from "./pages/About";
import Tools from "./pages/Tools";
import NotFound from "./pages/NotFound";

// Markdown, math and code colours are heavy, and only this page needs them.
const Notes = lazy(() => import("./pages/Notes"));

const queryClient = new QueryClient();

const App = () => (
  <ReduxProvider store={store}>
    <QueryClientProvider client={queryClient}>
      <ThemeProvider attribute="class" defaultTheme="light" enableSystem>
        <TooltipProvider>
          <Toaster />
          <Sonner />
          <BrowserRouter>
            <div className="min-h-screen bg-background text-foreground">
              <Navigation />
              <Routes>
                <Route path="/" element={<Home />} />
                <Route
                  path="/notes"
                  element={
                    <Suspense fallback={<div className="min-h-screen" />}>
                      <Notes />
                    </Suspense>
                  }
                />
                <Route path="/about" element={<About />} />
                <Route path="/tools" element={<Tools />} />
                <Route path="*" element={<NotFound />} />
              </Routes>
            </div>
          </BrowserRouter>
        </TooltipProvider>
      </ThemeProvider>
    </QueryClientProvider>
  </ReduxProvider>
);

export default App;
