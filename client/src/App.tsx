//app.ts
import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { AuthProvider } from "@/hooks/use-auth";
import NotFound from "@/pages/not-found";
import Home from "@/pages/Home";
import AuthPage from "@/pages/Auth";
import Chat from "@/pages/Chat";
import DiseaseDetection from "@/pages/DiseaseDetection";
import History from "@/pages/History";
import { ProtectedRoute } from "@/lib/protected-route";
import { Layout } from "@/components/Layout";
import { ThemeProvider } from "@/components/theme-provider";

function Router() {
  return (
    <Switch>
      <Route path="/auth" component={AuthPage} />
      <ProtectedRoute path="/" component={() => <Layout><Home /></Layout>} />
      <ProtectedRoute path="/chat" component={() => <Layout><Chat /></Layout>} />
      <ProtectedRoute path="/disease" component={() => <Layout><DiseaseDetection /></Layout>} />
      <ProtectedRoute path="/history" component={() => <Layout><History /></Layout>} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <ThemeProvider defaultTheme="dark" storageKey="vite-ui-theme">
        <AuthProvider>
          <Router />
          <Toaster />
        </AuthProvider>
      </ThemeProvider>
    </QueryClientProvider>
  );
}

export default App;
