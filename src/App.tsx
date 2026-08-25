import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { useState } from "react";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { LanguageProvider } from "@/contexts/LanguageContext";
import { toast } from "sonner";
import Index from "./pages/Index.tsx";
import NotFound from "./pages/NotFound.tsx";
import MachineDetail from "./pages/MachineDetail.tsx";
import BrandDetail from "./pages/BrandDetail.tsx";
import MachineryBrandDetail from "./pages/MachineryBrandDetail.tsx";
import PageLayout from "./components/layout/PageLayout";
import Auth from "./pages/Auth.tsx";
import ResetPassword from "./pages/ResetPassword.tsx";
import OAuthConsent from "./pages/OAuthConsent.tsx";
import AdminLayout from "./components/admin/AdminLayout";
import AdminDashboard from "./pages/admin/AdminDashboard.tsx";
import AdminProducts from "./pages/admin/AdminProducts.tsx";
import AdminBrands from "./pages/admin/AdminBrands.tsx";
import { AuthProvider } from "./hooks/useAuth";

const queryClient = new QueryClient();

const App = () => {
  const [items, setItems] = useState<string[]>([]);
  const [pulse, setPulse] = useState(false);

  const add = (name: string) => {
    setItems((prev) => [...prev, name]);
    setPulse(true);
    setTimeout(() => setPulse(false), 800);
    toast.success(`${name} added to selection`);
  };
  const remove = (idx: number) => setItems((p) => p.filter((_, i) => i !== idx));
  const clear = () => setItems([]);

  return (
    <QueryClientProvider client={queryClient}>
      <LanguageProvider>
        <TooltipProvider>
          <Toaster />
          <Sonner />
          <BrowserRouter>
            <AuthProvider>
              <Routes>
                <Route path="/auth" element={<Auth />} />
                <Route path="/reset-password" element={<ResetPassword />} />
                <Route path="/.lovable/oauth/consent" element={<OAuthConsent />} />
                <Route path="/admin" element={<AdminLayout />}>
                  <Route index element={<AdminDashboard />} />
                  <Route path="machinery" element={<AdminProducts kind="machinery" />} />
                  <Route path="cars" element={<AdminProducts kind="car" />} />
                  <Route path="brands" element={<AdminBrands />} />
                </Route>
                <Route
                  path="/*"
                  element={
                    <PageLayout>
                      <Routes>
                <Route
                  path="/"
                  element={
                    <Index
                      items={items}
                      pulse={pulse}
                      add={add}
                      remove={remove}
                      clear={clear}
                    />
                  }
                />
                <Route
                  path="/machinery/:slug"
                  element={<MachineDetail cartCount={items.length} pulse={pulse} add={add} />}
                />
                <Route
                  path="/machinery/:category/:brand"
                  element={
                    <MachineryBrandDetail
                      cartCount={items.length}
                      pulse={pulse}
                      add={add}
                    />
                  }
                />
                <Route
                  path="/cars/:brand"
                  element={<BrandDetail cartCount={items.length} pulse={pulse} add={add} />}
                />
                <Route path="*" element={<NotFound />} />
                      </Routes>
                    </PageLayout>
                  }
                />
              </Routes>
            </AuthProvider>
          </BrowserRouter>
        </TooltipProvider>
      </LanguageProvider>
    </QueryClientProvider>
  );
};

export default App;
