export const pageRoutes: Record<string, string> = {
  Overview: "/",
  "Asset Inventory": "/asset-inventory",
  "Vulnerability Findings": "/vulnerability-findings",
  "Priority Queue": "/priority-queue",
  "Risk Intelligence": "/risk-intelligence",
  "Remediation Center": "/remediation-center",
  "Policies & SLA": "/policies-sla",
  Integrations: "/integrations",
  Analytics: "/analytics",
  Reports: "/reports",
  Users: "/users",
  Settings: "/settings",
};

export const routePages: Record<string, string> = Object.fromEntries(
  Object.entries(pageRoutes).map(([page, route]) => [route, page])
);
