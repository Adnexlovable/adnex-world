import { PageNavigation } from "@/components/adnex/PageNavigation";
import { useLocation } from "react-router-dom";
import { useEffect } from "react";
import { Seo } from "@/components/Seo";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error("404 Error: User attempted to access non-existent route:", location.pathname);
  }, [location.pathname]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-muted">
      <Seo
        title="Page Not Found | ADNEX Oman"
        description="The page you are looking for does not exist. Browse ADNEX heavy machinery, premium 4x4 vehicles and outdoor equipment in Oman."
        path={location.pathname}
        noindex
      />
      <div className="w-full max-w-2xl px-5 text-center">
        <PageNavigation fallbackTo="/#home" items={[{ label: "Home", to: "/#home" }, { label: "Page not found" }]} />
        <h1 className="mb-4 text-4xl font-bold">404</h1>
        <p className="mb-4 text-xl text-muted-foreground">Oops! Page not found</p>
        <a href="/" className="text-primary underline hover:text-primary/90">
          Return to Home
        </a>
      </div>
    </div>
  );
};

export default NotFound;
