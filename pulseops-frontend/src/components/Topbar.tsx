import { Bell, ChevronDown, Command, Search } from "lucide-react";
export default function Topbar({ title }: { title: string }) {
  return <header className="topbar"><div className="breadcrumbs"><span>Workspace</span><span className="crumb-slash">/</span><b>{title}</b></div>
    <div className="top-actions"><button className="search-trigger"><Search size={15}/><span>Search anything...</span><kbd><Command size={10}/> K</kbd></button><button className="icon-button notification"><Bell size={18}/><i/></button><div className="top-user"><div className="avatar avatar-purple">UT</div><ChevronDown size={14}/></div></div>
  </header>;
}