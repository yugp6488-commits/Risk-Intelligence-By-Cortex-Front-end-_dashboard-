export type Severity = "Critical" | "High" | "Medium" | "Low";

export type Finding = {
  id: string;
  title: string;
  cve: string;
  asset: string;
  owner: string;
  severity: Severity;
  score: number;
  status: "Open" | "In progress" | "Resolved";
  age: string;
};
