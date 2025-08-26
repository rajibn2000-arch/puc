import { useState } from 'react';
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { LanguageProvider } from "@/contexts/LanguageContext";
import { AdminProvider, useAdmin } from "@/contexts/AdminContext";
import { FormProvider } from "@/contexts/FormContext";
import { Header } from "@/components/Header";
import { UserPanel } from "@/components/user/UserPanel";
import { AdminLogin } from "@/components/admin/AdminLogin";
import { AdminPanel } from "@/components/admin/AdminPanel";

const queryClient = new QueryClient();

const AppContent = () => {
  const [currentView, setCurrentView] = useState<'user' | 'admin'>('user');
  const { isLoggedIn } = useAdmin();

  return (
    <div className="min-h-screen bg-background">
      <Header currentView={currentView} onViewChange={setCurrentView} />
      
      <main>
        {currentView === 'user' ? (
          <UserPanel />
        ) : (
          isLoggedIn ? <AdminPanel /> : <AdminLogin />
        )}
      </main>
    </div>
  );
};

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <LanguageProvider>
        <AdminProvider>
          <FormProvider>
            <Toaster />
            <Sonner />
            <AppContent />
          </FormProvider>
        </AdminProvider>
      </LanguageProvider>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
