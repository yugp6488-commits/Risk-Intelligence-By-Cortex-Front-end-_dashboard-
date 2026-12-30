"use client";

import { useMemo, useState } from "react";
import { ArrowDownToLine, ArrowUpRight, Boxes, CircleCheck, Clock3, FileText, Filter, Plus, Search, ShieldAlert, Sparkles, X } from "lucide-react";
import { findings } from "@/data/demo";

type Row = { name: string; detail: string; status: string; metric: string };
type Section = { description: string; metrics: [string, string, string][]; rows: Row[]; tableTitle: string; cta: string };

const toFindingRow = (finding: (typeof findings)[number]) => ({
  name: finding.title,
  detail: `${finding.id} · ${finding.asset} · ${finding.cve}`,
  status: finding.status,
  metric: `CVSS ${finding.score}`,
});
const findingRows = findings.map(toFindingRow);

const sections: Record<string, Section> = {
  "Asset Inventory": {
    description: "A unified view of the assets represented in this demo workspace.",
    metrics: [["Inventoried assets", "248", "Across 6 business units"], ["Internet-facing", "32", "12 tagged as high exposure"], ["Unowned assets", "7", "Review ownership"]],
    tableTitle: "Recently observed assets",
    cta: "Add asset",
    rows: [
      { name: "prod-api-01", detail: "Production API · AWS us-east-1 · Linux", status: "Monitored", metric: "Criticality: High" },
      { name: "web-portal-prod", detail: "Customer portal · AWS us-west-2 · Web", status: "Monitored", metric: "Criticality: High" },
      { name: "worker-node-14", detail: "Compute cluster · AWS us-east-1 · Linux", status: "Needs review", metric: "Criticality: Medium" },
      { name: "billing-worker", detail: "Finance · Azure East US · Container", status: "Monitored", metric: "Criticality: High" },
    ],
  },
  "Vulnerability Findings": {
    description: "Search and review the fictional vulnerability findings in this workspace.",
    metrics: [["Total findings", "1,000", "Across 248 managed assets"], ["Critical / high", "300", "30% of all findings"], ["Past SLA", "18", "Requires review"]],
    tableTitle: "All demo findings",
    cta: "Export findings",
    rows: findingRows,
  },
  "Priority Queue": {
    description: "A risk-ranked shortlist of findings with the highest urgency in the demo dataset.",
    metrics: [["Needs attention", "18", "Past response target"], ["Critical findings", "86", "Across 31 assets"], ["Median CVSS", "8.7", "Median CVSS score"]],
    tableTitle: "Ranked priority queue",
    cta: "Export queue",
    rows: findings.filter((finding) => finding.severity === "Critical" || finding.severity === "High").map(toFindingRow),
  },
  "Risk Intelligence": {
    description: "Contextual risk signals used to help teams understand exposure and urgency.",
    metrics: [["Risk posture", "Elevated", "Demo assessment"], ["Active signals", "24", "Across your environment"], ["Threat activity", "Moderate", "Sample intelligence only"]],
    tableTitle: "Risk signals",
    cta: "Review signals",
    rows: [
      { name: "Public-facing critical service", detail: "prod-api-01 · External exposure", status: "Elevated", metric: "High impact" },
      { name: "Known exploit activity", detail: "CVE-2024-6387 · Sample threat context", status: "Review", metric: "Critical" },
      { name: "Sensitive business service", detail: "billing-worker · Finance", status: "Elevated", metric: "High impact" },
      { name: "Attack surface change", detail: "3 assets added this week · Fictional", status: "Informational", metric: "Low impact" },
    ],
  },
  "Remediation Center": {
    description: "Track example remediation work across teams. Status changes remain local to this demo.",
    metrics: [["Open tasks", "644", "Across 6 teams"], ["In progress", "214", "Assigned to owners"], ["Completed this month", "356", "Resolved findings"]],
    tableTitle: "Remediation tasks",
    cta: "Create task",
    rows: [
      { name: "Patch OpenSSH on production API", detail: "FND-2841 · Platform · prod-api-01", status: "Open", metric: "Due today" },
      { name: "Apply kernel security update", detail: "FND-2840 · Infrastructure · worker-node-14", status: "In progress", metric: "Due tomorrow" },
      { name: "Upgrade customer portal dependency", detail: "FND-2839 · AppSec · web-portal-prod", status: "Open", metric: "Due in 3 days" },
      { name: "Harden edge gateway TLS settings", detail: "FND-2838 · Platform · edge-gateway-02", status: "In progress", metric: "Due in 5 days" },
    ],
  },
  "Policies & SLA": {
    description: "Example policy coverage and response targets for the Acme Corporation workspace.",
    metrics: [["Active policies", "8", "Demo policy set"], ["SLA compliance", "92%", "Last 30 days"], ["At-risk findings", "18", "Review due dates"]],
    tableTitle: "Policies and service levels",
    cta: "Create policy",
    rows: [
      { name: "Critical vulnerability response", detail: "Critical severity · Security Operations", status: "Active", metric: "24 hours" },
      { name: "High vulnerability response", detail: "High severity · Engineering", status: "Active", metric: "7 days" },
      { name: "Production asset coverage", detail: "Production tier · Platform", status: "Review", metric: "95% target" },
      { name: "Exception review cycle", detail: "Risk exceptions · Security leadership", status: "Active", metric: "Quarterly" },
    ],
  },
  Integrations: {
    description: "Example integration catalog. No external systems are connected in this prototype.",
    metrics: [["Available connectors", "12", "Catalog examples"], ["Connected", "0", "Demo mode only"], ["Last sync", "—", "No live syncs"]],
    tableTitle: "Integration catalog",
    cta: "Browse catalog",
    rows: [
      { name: "Cloud inventory", detail: "AWS · Asset context connector example", status: "Not connected", metric: "Asset source" },
      { name: "Source control", detail: "GitHub · Repository context connector example", status: "Not connected", metric: "Code context" },
      { name: "Ticketing", detail: "Jira · Workflow connector example", status: "Not connected", metric: "Remediation" },
      { name: "Identity provider", detail: "Okta · Identity context connector example", status: "Not connected", metric: "Identity" },
    ],
  },
  Analytics: {
    description: "Explore fictional posture and remediation measures for this demo environment.",
    metrics: [["Mean time to remediate", "6.4 days", "30-day sample"], ["Risk reduction", "18.6%", "vs. prior month"], ["SLA performance", "92%", "Across severities"]],
    tableTitle: "Available analytics",
    cta: "Export analytics",
    rows: [
      { name: "Vulnerability posture", detail: "Severity distribution and exposure trend", status: "Ready", metric: "Updated today" },
      { name: "Remediation velocity", detail: "Resolution throughput by department", status: "Ready", metric: "30 days" },
      { name: "SLA performance", detail: "Response targets by severity and owner", status: "Ready", metric: "30 days" },
      { name: "Asset coverage", detail: "Inventory and ownership completeness", status: "Ready", metric: "Current sample" },
    ],
  },
  Reports: {
    description: "Example reports prepared from fictional dashboard data.",
    metrics: [["Reports", "14", "In this workspace"], ["Scheduled", "3", "Demo schedules"], ["Latest report", "Today", "Sample report"]],
    tableTitle: "Recent reports",
    cta: "Create report",
    rows: [
      { name: "Executive security posture", detail: "PDF · Organization-wide summary", status: "Ready", metric: "Today, 9:15 AM" },
      { name: "Critical findings digest", detail: "CSV · Security Operations", status: "Ready", metric: "Yesterday" },
      { name: "Monthly remediation trends", detail: "PDF · Department breakdown", status: "Scheduled", metric: "Jan 1, 2027" },
      { name: "Asset coverage review", detail: "CSV · Platform team", status: "Ready", metric: "Dec 22, 2026" },
    ],
  },
  Users: {
    description: "Manage sample workspace members and their assigned roles.",
    metrics: [["Workspace members", "24", "Across 6 teams"], ["Administrators", "3", "Workspace access"], ["Invitations pending", "2", "Demo records"]],
    tableTitle: "Workspace members",
    cta: "Invite user",
    rows: [
      { name: "Priya Shah", detail: "priya.shah@acmecorp.example · Security", status: "Admin", metric: "Active now" },
      { name: "Marcus Reed", detail: "marcus.reed@acmecorp.example · AppSec", status: "Member", metric: "2 hours ago" },
      { name: "Elena Wu", detail: "elena.wu@acmecorp.example · Infrastructure", status: "Member", metric: "Yesterday" },
      { name: "Daniel Cho", detail: "daniel.cho@acmecorp.example · Engineering", status: "Invited", metric: "Pending" },
    ],
  },
  Settings: {
    description: "Workspace preferences shown here are local demo settings and do not persist.",
    metrics: [["Workspace", "Acme Corporation", "Enterprise demo"], ["Time zone", "UTC−05:00", "Example setting"], ["Data mode", "Demo", "No live sources"]],
    tableTitle: "Workspace preferences",
    cta: "Save changes",
    rows: [
      { name: "Workspace profile", detail: "Organization name, logo, and contact details", status: "Configured", metric: "Edit" },
      { name: "Notification preferences", detail: "Email and in-app notification settings", status: "Configured", metric: "Edit" },
      { name: "Access controls", detail: "Roles, permissions, and session policies", status: "Configured", metric: "Review" },
      { name: "Data retention", detail: "Demo data lifecycle preferences", status: "Default", metric: "Edit" },
    ],
  },
};

const badgeClass = (status: string) => {
  if (["Active", "Ready", "Monitored", "Configured"].includes(status)) return "bg-emerald-50 text-emerald-700";
  if (["Open", "Elevated", "Review", "Needs review", "Invited", "Scheduled"].includes(status)) return "bg-amber-50 text-amber-700";
  if (status === "In progress") return "bg-violet-50 text-violet-700";
  if (status === "Not connected") return "bg-slate-100 text-slate-500";
  return "bg-blue-50 text-blue-700";
};

export function SectionPage({ activePage, onNotify }: { activePage: string; onNotify: (message: string) => void }) {
  const section = sections[activePage];
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState<Row | null>(null);
  const [rows, setRows] = useState(section.rows);
  const filteredRows = useMemo(() => rows.filter((row) => `${row.name} ${row.detail} ${row.status} ${row.metric}`.toLowerCase().includes(query.toLowerCase())), [rows, query]);
  const isIntegrationPage = activePage === "Integrations";

  const runAction = () => {
    onNotify(isIntegrationPage ? "Integrations are presentation-only; no external connection was started." : `${section.cta} is a demo affordance; no record or external system was changed.`);
  };
  const toggleStatus = (row: Row) => {
    const updatedStatus = row.status === "Resolved" ? "Open" : "Resolved";
    setRows((current) => current.map((item) => item.name === row.name ? { ...item, status: updatedStatus } : item));
    setSelected(null);
    onNotify(`${row.name} status updated in this demo`);
  };

  return <div className="mx-auto max-w-[1600px] px-4 pb-10 pt-6 md:px-7 md:pt-8">
    <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
      <div>
        <div className="mb-2 inline-flex items-center gap-1.5 rounded-full border border-blue-100 bg-blue-50 px-2.5 py-1 text-[9px] font-medium text-blue-700"><Sparkles size={11}/> CORTEX WORKSPACE <span className="ml-1 rounded bg-blue-100 px-1 py-0.5 text-[8px]">DEMO DATA</span></div>
        <h1 className="text-[24px] font-semibold tracking-[-.03em] text-slate-900 md:text-[28px]">{activePage}</h1>
        <p className="mt-1.5 text-[12px] text-slate-500">{section.description}</p>
      </div>
      <button onClick={runAction} className="flex h-9 items-center gap-2 rounded-lg bg-blue-600 px-3.5 text-[11px] font-medium text-white shadow-sm shadow-blue-200 hover:bg-blue-700">{activePage === "Reports" || activePage === "Analytics" || activePage === "Priority Queue" || activePage === "Vulnerability Findings" ? <ArrowDownToLine size={14}/> : <Plus size={14}/>} {section.cta}</button>
    </div>
    <div className="mb-5 rounded-lg border border-blue-100 bg-gradient-to-r from-blue-50/90 to-indigo-50/50 px-3.5 py-2.5 text-[10px] text-blue-800"><span className="font-semibold">Demo environment</span><span className="mx-2 text-blue-300">•</span>Fictional local data only. No live security scanning, integrations, or automated remediation are active.</div>
    <div className="mb-5 grid grid-cols-1 gap-3 sm:grid-cols-3">
      {section.metrics.map(([label, value, note], index) => <div key={label} className="rounded-xl border border-slate-200/80 bg-white p-4 card-shadow sm:p-5"><div className="flex items-start justify-between"><div><p className="text-[10px] font-medium text-slate-500">{label}</p><p className="mt-2 text-[23px] font-semibold leading-none tracking-[-.035em] text-slate-900">{value}</p></div><span className={`grid h-9 w-9 place-items-center rounded-lg ${index === 0 ? "bg-blue-50 text-blue-600" : index === 1 ? "bg-indigo-50 text-indigo-600" : "bg-emerald-50 text-emerald-600"}`}>{index === 0 ? <Boxes size={17}/> : index === 1 ? <ShieldAlert size={17}/> : <CircleCheck size={17}/>}</span></div><p className="mt-3 text-[9px] text-slate-400">{note}</p></div>)}
    </div>
    <section className="overflow-hidden rounded-xl border border-slate-200/80 bg-white card-shadow">
      <div className="flex flex-wrap items-center justify-between gap-3 p-4 sm:px-5"><div><h2 className="text-[13px] font-semibold text-slate-800">{section.tableTitle}</h2><p className="mt-1 text-[10px] text-slate-400">{filteredRows.length} records · sample data</p></div><label className="flex h-8 min-w-[190px] items-center gap-2 rounded-md border border-slate-200 bg-white px-2.5"><Search size={13} className="text-slate-400"/><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder={`Search ${activePage.toLowerCase()}...`} className="w-full bg-transparent text-[10px] outline-none placeholder:text-slate-400"/></label></div>
      <div className="flex items-center justify-between border-y border-slate-100 bg-slate-50/60 px-4 py-2.5 sm:px-5"><span className="flex items-center gap-1.5 text-[9px] text-slate-500"><Filter size={12}/> Showing {filteredRows.length} {activePage.toLowerCase()}</span>{isIntegrationPage && <span className="text-[9px] font-medium text-slate-500">All connectors disconnected in this demo</span>}</div>
      <div className="overflow-x-auto"><table className="w-full min-w-[650px] text-left"><thead><tr className="border-b border-slate-100 text-[9px] font-medium uppercase tracking-wide text-slate-400"><th className="px-5 py-3">Name</th><th className="px-3 py-3">Status</th><th className="px-3 py-3">Details</th><th className="px-4 py-3"></th></tr></thead><tbody>
        {filteredRows.length ? filteredRows.map((row) => <tr key={row.name} className="border-b border-slate-50 last:border-0 hover:bg-slate-50/70"><td className="px-5 py-3"><button onClick={() => setSelected(row)} className="text-left"><span className="block max-w-[250px] truncate text-[10px] font-medium text-slate-700 hover:text-blue-600">{row.name}</span><span className="mt-1 block max-w-[300px] truncate text-[9px] text-slate-400">{row.detail}</span></button></td><td className="px-3 py-3"><span className={`rounded px-1.5 py-1 text-[9px] font-medium ${badgeClass(row.status)}`}>{row.status}</span></td><td className="px-3 py-3 text-[10px] text-slate-500">{row.metric}</td><td className="px-4 py-3"><button onClick={() => setSelected(row)} className="rounded p-1 text-slate-400 hover:bg-slate-100" aria-label={`View ${row.name}`}><ArrowUpRight size={14}/></button></td></tr>) : <tr><td colSpan={4} className="p-10 text-center"><div className="mx-auto mb-2 grid h-9 w-9 place-items-center rounded-full bg-slate-100 text-slate-400"><Search size={16}/></div><p className="text-[11px] font-medium text-slate-600">No results found</p><p className="mt-1 text-[10px] text-slate-400">Try another search term.</p></td></tr>}
      </tbody></table></div>
      <div className="flex items-center justify-between border-t border-slate-100 px-4 py-3 sm:px-5"><span className="text-[9px] text-slate-400">Showing {filteredRows.length ? 1 : 0}–{filteredRows.length} of {filteredRows.length}</span><span className="flex items-center gap-1 text-[9px] text-slate-400"><Clock3 size={11}/> Demo data</span></div>
    </section>
    {selected && <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/35 p-4" onClick={() => setSelected(null)}><div role="dialog" aria-modal="true" aria-labelledby="section-row-title" onClick={(event) => event.stopPropagation()} className="w-full max-w-[440px] rounded-2xl border border-slate-200 bg-white p-5 shadow-2xl sm:p-6"><div className="flex items-start justify-between"><div className="grid h-9 w-9 place-items-center rounded-lg bg-blue-50 text-blue-600"><FileText size={17}/></div><button onClick={() => setSelected(null)} aria-label="Close details" className="rounded-md p-1 text-slate-400 hover:bg-slate-100"><X size={17}/></button></div><p className="mt-4 text-[9px] font-medium uppercase tracking-wide text-slate-400">{activePage} · Demo record</p><h2 id="section-row-title" className="mt-1 text-[17px] font-semibold text-slate-900">{selected.name}</h2><p className="mt-2 text-[11px] leading-5 text-slate-500">{selected.detail}</p><div className="mt-4 rounded-lg border border-slate-100 bg-slate-50/70 p-3"><p className="text-[9px] text-slate-400">Status / additional context</p><p className="mt-1 text-[11px] font-medium text-slate-700">{selected.status} · {selected.metric}</p></div><div className="mt-5 flex justify-end gap-2"><button onClick={() => setSelected(null)} className="h-9 rounded-lg border border-slate-200 px-3 text-[10px] font-medium text-slate-600">Close</button>{(activePage === "Vulnerability Findings" || activePage === "Priority Queue" || activePage === "Remediation Center") && <button onClick={() => toggleStatus(selected)} className="h-9 rounded-lg bg-blue-600 px-3.5 text-[10px] font-medium text-white hover:bg-blue-700">{selected.status === "Resolved" ? "Reopen record" : "Mark resolved"}</button>}</div></div></div>}
  </div>;
}
