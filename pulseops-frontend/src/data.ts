import type { Incident, Service } from "./types";

export const incidents: Incident[] = [
  { id: "INC-2847", title: "Elevated API latency in checkout flow", service: "Checkout API", severity: "Critical", status: "Investigating", assignee: "Aarav Sharma", initials: "AS", time: "2 min ago", duration: "18m", description: "p95 latency has crossed the 2s SLO threshold in the checkout API. Error rate is elevated in ap-south-1." },
  { id: "INC-2846", title: "Payment gateway intermittent failures", service: "Payment Service", severity: "High", status: "Identified", assignee: "Priya Nair", initials: "PN", time: "14 min ago", duration: "32m", description: "Payment provider requests are intermittently timing out. Failures are concentrated on card authorization." },
  { id: "INC-2845", title: "Worker queue backlog increasing", service: "Async Workers", severity: "Medium", status: "Monitoring", assignee: "Rohan Mehta", initials: "RM", time: "41 min ago", duration: "1h 06m", description: "Background processing queue depth increased after a traffic spike. Workers are catching up." },
  { id: "INC-2844", title: "Search indexing delay", service: "Search Platform", severity: "Low", status: "Resolved", assignee: "Neha Kapoor", initials: "NK", time: "2 hours ago", duration: "24m", description: "Indexing delay caused by a scheduled maintenance task. Backlog has cleared." },
  { id: "INC-2843", title: "Increased 5xx responses from user profile", service: "User API", severity: "High", status: "Resolved", assignee: "Dev Patel", initials: "DP", time: "4 hours ago", duration: "51m", description: "A database connection pool limit caused elevated 5xx responses. Pool size was adjusted." }
];

export const services: Service[] = [
  { name: "API Gateway", team: "Platform", status: "Operational", uptime: "99.99%", latency: "42ms", icon: "globe", color: "violet" },
  { name: "Checkout API", team: "Commerce", status: "Degraded", uptime: "99.82%", latency: "1.8s", icon: "shopping-bag", color: "orange" },
  { name: "Payment Service", team: "Payments", status: "Degraded", uptime: "99.91%", latency: "640ms", icon: "credit-card", color: "blue" },
  { name: "User API", team: "Identity", status: "Operational", uptime: "99.98%", latency: "86ms", icon: "users", color: "green" },
  { name: "Search Platform", team: "Discovery", status: "Operational", uptime: "99.95%", latency: "112ms", icon: "search", color: "pink" },
  { name: "Async Workers", team: "Platform", status: "Operational", uptime: "99.97%", latency: "210ms", icon: "layers", color: "cyan" }
];

export const traffic = [
  { time: "09:00", requests: 38, errors: 2 }, { time: "10:00", requests: 52, errors: 3 },
  { time: "11:00", requests: 47, errors: 2 }, { time: "12:00", requests: 68, errors: 5 },
  { time: "13:00", requests: 61, errors: 4 }, { time: "14:00", requests: 83, errors: 13 },
  { time: "15:00", requests: 74, errors: 7 }, { time: "16:00", requests: 91, errors: 4 },
  { time: "17:00", requests: 78, errors: 3 }, { time: "18:00", requests: 86, errors: 4 }
];