import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import TopBar from "@/components/TopBar";
import BookHome from "@/pages/BookHome";
import BookChapters from "@/pages/BookChapters";
import Study from "@/pages/Study";
import Notes from "@/pages/Notes";
import NotFound from "@/pages/not-found";

function Router() {
  return (
    <Switch>
      <Route path="/" component={BookHome} />
      <Route path="/book/:bookName">
        {params => <BookChapters bookName={params.bookName} />}
      </Route>
      <Route path="/study/:bookName/:chapter">
        {params => <Study bookName={params.bookName} chapterNumber={params.chapter} />}
      </Route>
      <Route path="/notes" component={Notes} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <div className="h-screen flex flex-col bg-background">
          <TopBar />
          <main className="flex-1 overflow-hidden">
            <Router />
          </main>
        </div>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
