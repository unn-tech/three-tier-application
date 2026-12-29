export type Severity = "Critical" | "High" | "Medium" | "Low";
export type IncidentStatus = "Investigating" | "Identified" | "Monitoring" | "Resolved";
export interface Incident {
  id: string; title: string; service: string; severity: Severity; status: IncidentStatus;
  assignee: string; initials: string; time: string; duration: string; description: string;
}
export interface Service {
  name: string; team: string; status: "Operational" | "Degraded" | "Outage";
  uptime: string; latency: string; icon: string; color: string;
}