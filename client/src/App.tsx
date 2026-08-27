/** Global Exchange system application: route map for the complete Karossy Group corporate website. */
/** Karossy Group application shell: routes use the Vite base path so the static GitHub Pages project URL remains navigable. */
import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Route, Router as WouterRouter, Switch } from "wouter";
import ErrorBoundary from "./components/ErrorBoundary";
import { ThemeProvider } from "./contexts/ThemeContext";
import { PageFrame } from "./components/SiteShell";
import Home from "./pages/Home";
import { RealEstate, Properties, PropertyDetail, ServicePage } from "./pages/EstatePages";
import { Foods, Catalogue, Quote } from "./pages/FoodPages";
import ProductDetail from "./pages/ProductDetail";
import { About, Contact, Insights, Legal, NotFound } from "./pages/GroupPages";

function Router() {
  return <PageFrame><Switch>
    <Route path="/" component={Home} />
    <Route path="/about" component={About} />
    <Route path="/real-estate" component={RealEstate} />
    <Route path="/properties" component={Properties} />
    <Route path="/properties/:slug" component={PropertyDetail} />
    <Route path="/services/:service" component={ServicePage} />
    <Route path="/foods" component={Foods} />
    <Route path="/catalogue/:slug" component={ProductDetail} />
    <Route path="/catalogue" component={Catalogue} />
    <Route path="/quote" component={Quote} />
    <Route path="/insights" component={Insights} />
    <Route path="/contact" component={Contact} />
    <Route path="/legal/:document" component={Legal} />
    <Route component={NotFound} />
  </Switch></PageFrame>;
}

export default function App() {
  const routerBase = import.meta.env.BASE_URL === "/" ? undefined : import.meta.env.BASE_URL.replace(/\/$/, "");
  return <ErrorBoundary><ThemeProvider defaultTheme="light"><TooltipProvider><Toaster position="top-right" richColors /><WouterRouter base={routerBase}><Router /></WouterRouter></TooltipProvider></ThemeProvider></ErrorBoundary>;
}
