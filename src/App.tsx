import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { SpeedInsights } from "@vercel/speed-insights/react";
import { Analytics } from "@vercel/analytics/react";
import { LanguageProvider } from "@/contexts/LanguageContext";
import Index from "./pages/Index.tsx";
import NotFound from "./pages/NotFound.tsx";
import MachineryRoute from "./pages/MachineryRoute.tsx";
import BrandDetail from "./pages/BrandDetail.tsx";
import MachineryBrandDetail from "./pages/MachineryBrandDetail.tsx";
import ShowcaseDetail from "./pages/ShowcaseDetail.tsx";
import Vision2040 from "./pages/Vision2040.tsx";
import Inventory from "./pages/Inventory.tsx";
import PageLayout from "./components/layout/PageLayout";
import Auth from "./pages/Auth.tsx";
import ResetPassword from "./pages/ResetPassword.tsx";
import OAuthConsent from "./pages/OAuthConsent.tsx";
import AdminLayout from "./components/admin/AdminLayout";
import AdminDashboard from "./pages/admin/AdminDashboard.tsx";
import AdminProducts from "./pages/admin/AdminProducts.tsx";
import AdminBrands from "./pages/admin/AdminBrands.tsx";
import AdminLeads from "./pages/admin/AdminLeads.tsx";
import AdminPartners from "./pages/admin/AdminPartners.tsx";
import AdminSeo from "./pages/admin/AdminSeo.tsx";
import AdminLeases from "./pages/admin/AdminLeases.tsx";
import InvestorPortal from "./pages/InvestorPortal.tsx";

import { AuthProvider } from "./hooks/useAuth";

const queryClient = new QueryClient();

const App = () => (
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
                <Route path="spare-parts" element={<AdminProducts kind="part" />} />

                <Route path="brands" element={<AdminBrands />} />
                <Route path="leads" element={<AdminLeads />} />
                <Route path="partners" element={<AdminPartners />} />
                <Route path="leases" element={<AdminLeases />} />
                <Route path="seo" element={<AdminSeo />} />


              </Route>
              <Route
                path="/*"
                element={
                  <PageLayout>
                    <Routes>
                      <Route path="/" element={<Index />} />
                      <Route path="/invest/vision-2040" element={<Vision2040 />} />
                      <Route path="/inventory" element={<Inventory />} />
                      <Route path="/investor" element={<InvestorPortal />} />
                      <Route path="/machinery/:slug" element={<MachineryRoute />} />
                      <Route
                        path="/machinery/:category/:brand"
                        element={<MachineryBrandDetail />}
                      />
                      <Route
                        path="/machinery/:category/:brand/:slug"
                        element={<ShowcaseDetail />}
                      />
                      <Route path="/cars/:brand" element={<BrandDetail />} />
                      <Route path="/cars/:brand/:slug" element={<ShowcaseDetail />} />
                      <Route path="/spare-parts/:slug" element={<ShowcaseDetail />} />
                      <Route path="*" element={<NotFound />} />
                    </Routes>
                  </PageLayout>
                }
              />
            </Routes>
          </AuthProvider>
        </BrowserRouter>
        <SpeedInsights />
        <Analytics />
      </TooltipProvider>
    </LanguageProvider>
  </QueryClientProvider>
);

export default App;
