import { useState } from "react";
import { X, Clock3, UserRound, Activity, MessageSquare, CheckCircle2 } from "lucide-react";
import type { Incident } from "../types";
export default function IncidentDrawer({ incident, onClose, onResolve }: { incident: Incident; onClose: () => void; onResolve: (id: string) => void }) {
  const [comment, setComment] = useState("");
  return <div className="drawer-backdrop" onMouseDown={onClose}><section className="incident-drawer" onMouseDown={e => e.stopPropagation()}>
    <div className="drawer-head"><span className="eyebrow">{incident.id}</span><button className="icon-button" onClick={onClose}><X size={18}/></button></div>
    <h2>{incident.title}</h2><div className="drawer-badges"><span className={`severity severity-${incident.severity.toLowerCase()}`}><i/>{incident.severity} severity</span><span className={`status status-${incident.status.toLowerCase()}`}>{incident.status}</span></div>
    <p className="drawer-description">{incident.description}</p>
    <div className="detail-grid"><div><small>Service</small><b>{incident.service}</b></div><div><small>Duration</small><b><Clock3 size={14}/>{incident.duration}</b></div><div><small>Assignee</small><b><UserRound size={14}/>{incident.assignee}</b></div><div><small>Created</small><b>{incident.time}</b></div></div>
    <div className="drawer-section"><h3><Activity size={16}/> Activity timeline</h3><div className="timeline"><div className="timeline-item"><i className="timeline-dot red"/><div><b>Incident detected</b><small>Alert rule triggered · {incident.time}</small></div></div><div className="timeline-item"><i className="timeline-dot blue"/><div><b>Investigation started</b><small>Assigned to {incident.assignee}</small></div></div><div className="timeline-item"><i className="timeline-dot gray"/><div><b>Next update pending</b><small>Keep stakeholders informed</small></div></div></div></div>
    <div className="drawer-section"><h3><MessageSquare size={16}/> Add an update</h3><textarea value={comment} onChange={e => setComment(e.target.value)} placeholder="Share an investigation update..." rows={3}/><button className="button button-secondary button-full" disabled={!comment.trim()} onClick={() => setComment("")}>Post update</button></div>
    {incident.status !== "Resolved" && <button className="button button-primary button-full resolve-button" onClick={() => onResolve(incident.id)}><CheckCircle2 size={16}/> Mark as resolved</button>}
  </section></div>;
}