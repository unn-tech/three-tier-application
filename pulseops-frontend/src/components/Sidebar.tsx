import { Activity, AlertTriangle, BarChart3, Boxes, ChevronDown, CircleHelp, ClipboardList, LayoutDashboard, Settings, ShieldCheck, Users } from "lucide-react";

const nav = [
  { label: "OVERVIEW", items: [{ name: "Dashboard", icon: LayoutDashboard }, { name: "Incidents", icon: AlertTriangle, count: "4" }, { name: "Services", icon: Boxes }, { name: "On-call", icon: Users }] },
  { label: "ANALYZE", items: [{ name: "Monitoring", icon: Activity }, { name: "Reports", icon: BarChart3 }, { name: "Postmortems", icon: ClipboardList }] }
];

export default function Sidebar({ active, onNavigate }: { active: string; onNavigate: (page: string) => void }) {
  return <aside className="sidebar">
    <div className="brand"><div className="brand-mark"><Activity size={19} /></div><span>pulse<span className="brand-light">ops</span></span><span className="brand-tag">BETA</span></div>
    <button className="workspace"><div className="workspace-icon">N</div><span><b>Northstar Inc.</b><small>Enterprise workspace</small></span><ChevronDown size={15} /></button>
    <div className="nav-groups">{nav.map(group => <div className="nav-group" key={group.label}><div className="nav-label">{group.label}</div>{group.items.map(item => <button key={item.name} onClick={() => onNavigate(item.name)} className={`nav-item ${active === item.name ? "active" : ""}`}><item.icon size={17} /><span>{item.name}</span>{item.count && <em>{item.count}</em>}</button>)}</div>)}</div>
    <div className="sidebar-bottom">
      <button className="nav-item" onClick={() => onNavigate("Settings")}><Settings size={17}/><span>Settings</span></button>
      <button className="nav-item"><CircleHelp size={17}/><span>Help & support</span></button>
      <div className="sidebar-profile"><div className="avatar avatar-purple">UT</div><span><b>Unnati Tyagi</b><small>Platform Engineer</small></span><ChevronDown size={15}/></div>
      <div className="sidebar-version"><ShieldCheck size={13}/> All systems protected</div>
    </div>
  </aside>;
}