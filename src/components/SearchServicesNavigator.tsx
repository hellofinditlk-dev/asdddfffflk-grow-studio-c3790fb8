import { Link, useLocation } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { HUB_GROUPS, HUB_PAGES, findHubPage, type HubGroupId } from "@/data/searchServicesHub";

/** "Which service do I need?" map shown on every SEO / AI-search page so visitors see main pages vs subpages. */
const SearchServicesNavigator = () => {
  const { pathname } = useLocation();
  const current = findHubPage(pathname);
  if (!current) return null;
  const parent = HUB_GROUPS[current.group];
  const parentPage = HUB_PAGES.find((p) => p.path === parent.mainPath)!;
  const groups = (Object.keys(HUB_GROUPS) as HubGroupId[]).filter((g) => HUB_GROUPS[g].family === parent.family);

  return (
    <aside aria-label="Which service do I need?" className="bg-secondary/40 border-t border-border py-12">
      <div className="container mx-auto px-6 max-w-6xl">
        {current.kind !== "main" && (
          <p className="text-sm text-muted-foreground mb-2">
            {current.kind === "guide" ? "Need help? See our " : "Part of our "}
            <Link to={parentPage.path} className="text-primary font-semibold hover:underline">{parentPage.label}</Link>
          </p>
        )}
        <h2 className="font-heading text-2xl md:text-3xl font-bold text-foreground mb-2">Which service do I need?</h2>
        <p className="text-muted-foreground mb-8">
          Start with the main page for your goal, then pick the specialist service.
          {current.kind === "main" && (
            <> All services are run by our <Link to="/" className="text-primary font-semibold hover:underline">digital marketing agency Sri Lanka</Link> team.</>
          )}
        </p>
        <div className={`grid gap-6 ${groups.length >= 3 ? "md:grid-cols-3" : groups.length === 2 ? "md:grid-cols-2" : "max-w-xl"}`}>
          {groups.map((g) => {
            const pages = HUB_PAGES.filter((p) => p.group === g && p.kind !== "guide");
            const guides = HUB_PAGES.filter((p) => p.group === g && p.kind === "guide");
            return (
              <div key={g} className="rounded-xl border border-border bg-card p-5">
                <p className="font-heading font-bold text-foreground mb-3">{HUB_GROUPS[g].title}</p>
                <ul className="space-y-2">
                  {pages.map((p) => {
                    const active = p.path === current.path;
                    return (
                      <li key={p.path}>
                        <Link
                          to={p.path}
                          aria-current={active ? "page" : undefined}
                          className={`block rounded-lg px-3 py-2 transition-colors ${active ? "bg-primary/10 ring-1 ring-primary" : "hover:bg-secondary"} ${p.kind === "sub" ? "ml-3" : ""}`}
                        >
                          <span className="flex items-center gap-1.5 text-sm font-semibold text-primary">
                            {p.label}{p.kind === "main" && <span className="text-xs font-medium text-muted-foreground">· start here</span>}
                            <ArrowRight className="w-3.5 h-3.5" />
                          </span>
                          {p.forWho && <span className="block text-xs text-muted-foreground">{p.forWho}</span>}
                        </Link>
                      </li>
                    );
                  })}
                </ul>
                {guides.length > 0 && (
                  <>
                    <p className="mt-4 mb-1 text-xs font-semibold uppercase tracking-wide text-muted-foreground">Free guides</p>
                    <ul className="flex flex-wrap gap-x-3 gap-y-1">
                      {guides.map((p) => (
                        <li key={p.path}><Link to={p.path} className={`text-xs hover:underline ${p.path === current.path ? "text-foreground font-semibold" : "text-primary"}`}>{p.label}</Link></li>
                      ))}
                    </ul>
                  </>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </aside>
  );
};

export default SearchServicesNavigator;
