import { QueryClient } from "@tanstack/react-query";
import { createRouter } from "@tanstack/react-router";
import { parseCampaignSearch, stringifyCampaignSearch } from "./lib/query-parameters";
import { routeTree } from "./routeTree.gen";

export const getRouter = () => {
  // One client per request: a module-level QueryClient leaks cached data between SSR requests.
  const queryClient = new QueryClient();

  const router = createRouter({
    routeTree,
    parseSearch: parseCampaignSearch,
    stringifySearch: stringifyCampaignSearch,
    context: { queryClient },
    scrollRestoration: true,
    // Lets Query own freshness; set caching defaults on the QueryClient, not the router.
    defaultPreloadStaleTime: 0,
  });

  return router;
};
