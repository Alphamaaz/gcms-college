import { Switch, Route, Router as WouterRouter } from "wouter";
import { useHashLocation } from "wouter/use-hash-location";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";
import Home from "@/pages/home";
import About from "@/pages/about";
import Faculty from "@/pages/faculty";
import FacultyProfile from "@/pages/faculty-profile"; 
import Programs from "@/pages/programs";
import Sports from "@/pages/sports";
import Gallery from "@/pages/gallery";
import Contact from "@/pages/contact";
import CollegeChatbot from "@/components/college-chatbot";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/about" component={About} />
      <Route path="/faculty" component={Faculty} />
      <Route path="/faculty/:slug" component={FacultyProfile} />
      <Route path="/programs" component={Programs} />
      <Route path="/sports" component={Sports} />
      <Route path="/gallery" component={Gallery} />
      <Route path="/contact" component={Contact} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <div className="page-transition">
          <WouterRouter hook={useHashLocation}>
            <Router />
          </WouterRouter>
        </div>
        <CollegeChatbot />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
