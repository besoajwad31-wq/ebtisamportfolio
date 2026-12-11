import { QueryClient } from "@tanstack/react-query";
import { createRouter, rootRouteId } from "@tanstack/react-router";
import { describe, expect, it } from "vitest";

import { routeTree } from "@/routeTree.gen";

// Match routes without running loaders or rendering: loaders may need a server or
// network the test run lacks, and jsdom never loads the stylesheets React waits on.
describe("App routing", () => {
  it("matches Activities and preserves the existing hackathon detail URL", () => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });
    expect(router.matchRoutes("/activities").at(-1)?.routeId).toBe("/activities");
    expect(router.matchRoutes("/projects/sports-hackathon").at(-1)?.routeId).toBe("/projects/$slug");
  });
  it("matches both EISE 232 project detail pages", () => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });
    expect(router.matchRoutes("/projects/statistical-analysis-modeling").at(-1)?.routeId).toBe("/projects/$slug");
    expect(router.matchRoutes("/projects/handwashing-optimization-full-factorial-doe").at(-1)?.routeId).toBe("/projects/$slug");
  });

  it("matches a page for / instead of falling back to not found", () => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });

    const matches = router.matchRoutes("/");

    expect(matches.at(-1)?.routeId).not.toBe(rootRouteId);
  });
});
