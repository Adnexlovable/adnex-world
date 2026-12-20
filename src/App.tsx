import { lazy, Suspense } from "react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Route, Routes } from "react-router-dom";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { LanguageProvider } from "@/contexts/LanguageContext";
import PageLayout from "./components/layout/PageLayout";
import { AuthProvider } from "./hooks/useAuth";
import { ClientAnalytics } from "./components/ClientAnalytics";
import { SiteVisitTracker } from "./components/SiteVisitTracker";
import Index from "./pages/Index.tsx";

const NotFound = lazy(() => import("./pages/NotFound.tsx"));
const MachineryRoute = lazy(() => import("./pages/MachineryRoute.tsx"));
const BrandDetail = lazy(() => import("./pages/BrandDetail.tsx"));
const MachineryBrandDetail = lazy(() => import("./pages/MachineryBrandDetail.tsx"));
const ShowcaseDetail = lazy(() => import("./pages/ShowcaseDetail.tsx"));
const Vision2040 = lazy(() => import("./pages/Vision2040.tsx"));
const Inventory = lazy(() => import("./pages/Inventory.tsx"));
const MachineryHub = lazy(() => import("./pages/MachineryHub.tsx"));
const CarsHub = lazy(() => import("./pages/CarsHub.tsx"));
const SparePartsHub = lazy(() => import("./pages/SparePartsHub.tsx"));
const Faq = lazy(() => import("./pages/Faq.tsx"));
const Auth = lazy(() => import("./pages/Auth.tsx"));
const ResetPassword = lazy(() => import("./pages/ResetPassword.tsx"));
const OAuthConsent = lazy(() => import("./pages/OAuthConsent.tsx"));
const AdminLayout = lazy(() => import("./components/admin/AdminLayout"));
const AdminDashboard = lazy(() => import("./pages/admin/AdminDashboard.tsx"));
const AdminProducts = lazy(() => import("./pages/admin/AdminProducts.tsx"));
const AdminBrands = lazy(() => import("./pages/admin/AdminBrands.tsx"));
const AdminLeads = lazy(() => import("./pages/admin/AdminLeads.tsx"));
const AdminPartners = lazy(() => import("./pages/admin/AdminPartners.tsx"));
const AdminSeo = lazy(() => import("./pages/admin/AdminSeo.tsx"));
const AdminLeases = lazy(() => import("./pages/admin/AdminLeases.tsx"));
const AdminAnalytics = lazy(() => import("./pages/admin/AdminAnalytics.tsx"));
const AdminHomepage = lazy(() => import("./pages/admin/AdminHomepage.tsx"));
const AdminMedia = lazy(() => import("./pages/admin/AdminMedia.tsx"));
const AdminSecurity = lazy(() => import("./pages/admin/AdminSecurity.tsx"));
const AdminActivity = lazy(() => import("./pages/admin/AdminActivity.tsx"));
const AdminPreview = lazy(() => import("./pages/admin/AdminPreview.tsx"));
const JcbLanding = lazy(() => import("./pages/JcbLanding.tsx"));
const InvestorPortal = lazy(() => import("./pages/InvestorPortal.tsx"));

const queryClient = new QueryClient();

const routePath = (prefix: string, path: string) => (path === "/" ? prefix || "/" : `${prefix}${path}`);

const App = () => (
  <QueryClientProvider client={queryClient}>
    <LanguageProvider>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <AuthProvider>
          <Suspense fallback={<div className="min-h-screen bg-background" />}>
            <Routes>
              <Route path="/auth" element={<Auth />} />
              <Route path="/admin-preview" element={<AdminPreview />} />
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
                <Route path="analytics" element={<AdminAnalytics />} />
                <Route path="homepage" element={<AdminHomepage />} />
                <Route path="photos" element={<AdminMedia />} />
                <Route path="security" element={<AdminSecurity />} />
                <Route path="activity" element={<AdminActivity />} />
              </Route>
              <Route
                path="/*"
                element={
                  <PageLayout>
                    <Routes>
                      {["", "/ar"].map((prefix) => (
                        <Route key={prefix || "en"} path={routePath(prefix, "/")} element={<Index />} />
                      ))}
                      {["", "/ar"].map((prefix) => (
                        <Route key={`v-${prefix}`} path={routePath(prefix, "/invest/vision-2040")} element={<Vision2040 />} />
                      ))}
                      {["", "/ar"].map((prefix) => (
                        <Route key={`i-${prefix}`} path={routePath(prefix, "/inventory")} element={<Inventory />} />
                      ))}
                      {["", "/ar"].map((prefix) => (
                        <Route key={`mh-${prefix}`} path={routePath(prefix, "/machinery")} element={<MachineryHub />} />
                      ))}
                      {["", "/ar"].map((prefix) => (
                        <Route key={`uj-${prefix}`} path={routePath(prefix, "/used-jcb")} element={<JcbLanding />} />
                      ))}
                      {["", "/ar"].map((prefix) => (
                        <Route key={`jo-${prefix}`} path={routePath(prefix, "/jcb-oman")} element={<JcbLanding />} />
                      ))}
                      {["", "/ar"].map((prefix) => (
                        <Route key={`ch-${prefix}`} path={routePath(prefix, "/cars")} element={<CarsHub />} />
                      ))}
                      {["", "/ar"].map((prefix) => (
                        <Route key={`ph-${prefix}`} path={routePath(prefix, "/spare-parts")} element={<SparePartsHub />} />
                      ))}
                      {["", "/ar"].map((prefix) => (
                        <Route key={`faq-${prefix}`} path={routePath(prefix, "/faq")} element={<Faq />} />
                      ))}
                      <Route path="/investor" element={<InvestorPortal />} />
                      {["", "/ar"].map((prefix) => (
                        <Route key={`m-${prefix}`} path={routePath(prefix, "/machinery/:slug")} element={<MachineryRoute />} />
                      ))}
                      {["", "/ar"].map((prefix) => (
                        <Route key={`mb-${prefix}`} path={routePath(prefix, "/machinery/:category/:brand")} element={<MachineryBrandDetail />} />
                      ))}
                      {["", "/ar"].map((prefix) => (
                        <Route key={`ms-${prefix}`} path={routePath(prefix, "/machinery/:category/:brand/:slug")} element={<ShowcaseDetail />} />
                      ))}
                      {["", "/ar"].map((prefix) => (
                        <Route key={`c-${prefix}`} path={routePath(prefix, "/cars/:brand")} element={<BrandDetail />} />
                      ))}
                      {["", "/ar"].map((prefix) => (
                        <Route key={`cs-${prefix}`} path={routePath(prefix, "/cars/:brand/:slug")} element={<ShowcaseDetail />} />
                      ))}
                      {["", "/ar"].map((prefix) => (
                        <Route key={`p-${prefix}`} path={routePath(prefix, "/spare-parts/:slug")} element={<ShowcaseDetail />} />
                      ))}
                      <Route path="*" element={<NotFound />} />
                    </Routes>
                  </PageLayout>
                }
              />
            </Routes>
          </Suspense>
        </AuthProvider>
        <SiteVisitTracker />
        <ClientAnalytics />
      </TooltipProvider>
    </LanguageProvider>
  </QueryClientProvider>
);

export default App;
