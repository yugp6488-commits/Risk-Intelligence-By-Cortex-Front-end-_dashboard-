import type { Finding } from "@/types";

export const severityData = [
  { name: "Critical", value: 86, color: "#ef4444" },
  { name: "High", value: 214, color: "#f97316" },
  { name: "Medium", value: 412, color: "#f5b429" },
  { name: "Low", value: 288, color: "#22a06b" },
];

export const remediationData = [
  { name: "Resolved", value: 356, color: "#2563eb" },
  { name: "In progress", value: 214, color: "#8b5cf6" },
  { name: "Open", value: 430, color: "#e8edf5" },
];

export const trendData = [
  { month: "Jul", opened: 190, resolved: 150 },
  { month: "Aug", opened: 230, resolved: 180 },
  { month: "Sep", opened: 210, resolved: 205 },
  { month: "Oct", opened: 285, resolved: 220 },
  { month: "Nov", opened: 255, resolved: 245 },
  { month: "Dec", opened: 310, resolved: 275 },
];

export const departmentData = [
  { name: "Engineering", critical: 38, other: 142 },
  { name: "IT Ops", critical: 25, other: 108 },
  { name: "Product", critical: 19, other: 84 },
  { name: "Finance", critical: 13, other: 72 },
  { name: "Marketing", critical: 8, other: 56 },
];

export const findings: Finding[] = [
  { id: "FND-2841", title: "OpenSSH regreSSHion remote code execution", cve: "CVE-2024-6387", asset: "prod-api-01", owner: "Platform Engineering", severity: "Critical", score: 9.8, status: "Open", age: "18 min ago" },
  { id: "FND-2840", title: "Linux kernel privilege escalation", cve: "CVE-2024-1086", asset: "worker-node-14", owner: "Cloud Infrastructure", severity: "Critical", score: 9.1, status: "In progress", age: "52 min ago" },
  { id: "FND-2839", title: "Confluence remote code execution", cve: "CVE-2023-22527", asset: "collab-prod-02", owner: "Enterprise Apps", severity: "Critical", score: 9.8, status: "Open", age: "1 h ago" },
  { id: "FND-2838", title: "Apache HTTP Server request smuggling", cve: "CVE-2023-25690", asset: "edge-gateway-02", owner: "Platform Engineering", severity: "High", score: 8.2, status: "In progress", age: "3 h ago" },
  { id: "FND-2837", title: "Spring Framework remote code execution", cve: "CVE-2022-22965", asset: "customer-portal-prod", owner: "Application Security", severity: "High", score: 8.1, status: "Open", age: "5 h ago" },
  { id: "FND-2836", title: "OpenSSL denial of service", cve: "CVE-2023-2650", asset: "payments-api-03", owner: "Payments Platform", severity: "High", score: 7.5, status: "In progress", age: "Yesterday" },
  { id: "FND-2835", title: "Kubernetes API server information exposure", cve: "CVE-2023-5528", asset: "eks-prod-us-east-1", owner: "Cloud Infrastructure", severity: "Medium", score: 6.5, status: "Open", age: "Yesterday" },
  { id: "FND-2834", title: "Node.js HTTP request smuggling", cve: "CVE-2023-30589", asset: "identity-service-01", owner: "Identity Platform", severity: "Medium", score: 6.1, status: "Resolved", age: "2 days ago" },
  { id: "FND-2833", title: "PostgreSQL privilege escalation", cve: "CVE-2023-39417", asset: "analytics-db-prod", owner: "Data Platform", severity: "Medium", score: 5.5, status: "Open", age: "2 days ago" },
  { id: "FND-2832", title: "Container base image missing security updates", cve: "N/A", asset: "billing-worker", owner: "Payments Platform", severity: "High", score: 7.4, status: "Open", age: "3 days ago" },
  { id: "FND-2831", title: "TLS certificate nearing expiration", cve: "N/A", asset: "api-gateway-prod", owner: "Platform Engineering", severity: "Low", score: 3.1, status: "In progress", age: "4 days ago" },
  { id: "FND-2830", title: "Unrestricted S3 bucket access policy", cve: "N/A", asset: "customer-exports-prod", owner: "Cloud Infrastructure", severity: "Critical", score: 9.4, status: "Resolved", age: "5 days ago" },
];

export const activities = [
  { initials: "PS", color: "blue", text: "Priya Shah", action: "assigned FND-2841 to Platform Engineering", time: "18 min ago" },
  { initials: "MR", color: "purple", text: "Marcus Reed", action: "closed the S3 access policy finding", time: "52 min ago" },
  { initials: "EW", color: "green", text: "Elena Wu", action: "reviewed the production critical response SLA", time: "2 hours ago" },
];
