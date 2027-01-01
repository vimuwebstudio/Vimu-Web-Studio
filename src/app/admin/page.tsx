"use client";

import { useEffect, useState } from "react";
import { LayoutDashboard, Globe, Wallet, Settings, LogOut, Plus, Pencil, Trash2, Save, X, ExternalLink, Image as ImageIcon, ShieldCheck } from "lucide-react";

import { defaultProjects as projectsDefault, defaultPackages as packagesDefault } from "@/lib/defaults";

import { defaultContact, cleanNumber } from "@/lib/contact";

type Project = { id: string; title: string; category: string; description: string; url: string; image: string; };
type Package = { id: string; name: string; price: string; description: string; features: string[]; featured?: boolean; };
const read = <T,>(key: string, fallback: T): T => { try { const value = localStorage.getItem(key); return value ? JSON.parse(value) as T : fallback; } catch { return fallback; } };

// crypto.randomUUID() only exists on HTTPS or localhost, so build the id without it.
const newId = () => `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;

export default function Admin() {
 const [logged, setLogged] = useState(false);
 const [password, setPassword] = useState("");
 const [tab, setTab] = useState<"overview"|"projects"|"pricing"|"settings">("overview");
 const [projects, setProjects] = useState<Project[]>(projectsDefault);
 const [packages, setPackages] = useState<Package[]>(packagesDefault);
 const [maintenance, setMaintenance] = useState({ min: "5,000", max: "15,000" });
 const [editingProject, setEditingProject] = useState<Project|null>(null);
 const [editingPackage, setEditingPackage] = useState<Package|null>(null);
 const [notice, setNotice] = useState("");
 const [contact, setContact] = useState(defaultContact);
 const [ready, setReady] = useState(false);
 useEffect(() => {
  if (!logged) return;
  fetch("/api/content", { cache: "no-store" }).then(async res => {
   if (!res.ok) throw new Error();
   const d = await res.json();
   // Nothing in the database yet: start from what this browser saved earlier.
   setProjects(d.projects ?? read("vimu-projects", projectsDefault));
   setPackages(d.packages ?? read("vimu-packages", packagesDefault));
   setMaintenance(d.maintenance ?? read("vimu-maintenance", { min: "5,000", max: "15,000" }));
   setContact({ ...defaultContact, ...d.contact });
   setReady(true);
  }).catch(() => setNotice("Could not load the database. Check the Supabase settings, then reload."));
 }, [logged]);
 const save = async (key: string, value: unknown) => {
  if (!ready) { setNotice("Not connected to the database, so nothing was saved."); return false; }
  setNotice("Saving...");
  const res = await fetch("/api/content", { method: "PUT", headers: { "Content-Type": "application/json", "x-admin-password": encodeURIComponent(password) }, body: JSON.stringify({ key, value }) }).catch(() => null);
  setNotice(res?.ok ? "Saved. Visitors can now see it." : "Save failed. Please try again.");
  return !!res?.ok;
 };
 const saveProjects = async (next: Project[]) => { if (await save("projects", next)) setProjects(next); };
 const savePackages = async (next: Package[]) => { if (await save("packages", next)) setPackages(next); };
 const upload = async (file?: File) => {
  if (!file) return;
  setNotice("Uploading photo...");
  const form = new FormData(); form.append("file", file);
  const res = await fetch("/api/upload", { method: "POST", headers: { "x-admin-password": encodeURIComponent(password) }, body: form }).catch(() => null);
  if (!res?.ok) { setNotice("Upload failed. Use a JPG, PNG or WEBP under 4 MB."); return; }
  const { url } = await res.json();
  setEditingProject(p => p && { ...p, image: url });
  setNotice("Photo uploaded. Press Save project.");
 };
 const login = async (e: React.FormEvent) => {
  e.preventDefault();
  try {
   const res = await fetch("/api/admin-login", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ password }) });
   if (res.ok) { setLogged(true); setNotice(""); }
   else setNotice(res.status === 500 ? "ADMIN_PASSWORD is not set on the server." : "Incorrect password.");
  } catch { setNotice("Could not reach the server. Try again."); }
 };
 const blankProject: Project = { id: "", title: "", category: "Business Website", description: "", url: "", image: "" };
 const blankPackage: Package = { id: "", name: "", price: "", description: "", features: [], featured: false };

 if (!logged) return <div className="login-screen"><div className="login-card"><a href="/" className="admin-brand"><img src="/vimu-mark.png" alt=""/> VIMU <b>WEB STUDIO</b></a><div className="login-icon"><ShieldCheck size={28}/></div><div className="eyebrow">PRIVATE WORKSPACE</div><h1>Welcome back.</h1><p>Sign in to manage your website content.</p><form onSubmit={login}><label>Admin password</label><input type="password" value={password} onChange={e=>setPassword(e.target.value)} placeholder="Enter admin password"/><button className="button button-primary full">Sign in <ExternalLink size={16}/></button></form>{notice && <div className="notice">{notice}</div>}<a className="back-home" href="/">← Back to website</a></div></div>;

 return <div className="admin-layout"><aside className="admin-sidebar"><a href="/" className="admin-brand"><img src="/vimu-mark.png" alt=""/> VIMU <b>WEB STUDIO</b></a><div className="sidebar-label">WORKSPACE</div><button className={tab==="overview"?"side-item active":"side-item"} onClick={()=>setTab("overview")}><LayoutDashboard/> Overview</button><button className={tab==="projects"?"side-item active":"side-item"} onClick={()=>setTab("projects")}><Globe/> Portfolio</button><button className={tab==="pricing"?"side-item active":"side-item"} onClick={()=>setTab("pricing")}><Wallet/> Pricing</button><button className={tab==="settings"?"side-item active":"side-item"} onClick={()=>setTab("settings")}><Settings/> Settings</button><div className="sidebar-bottom"><a href="/" className="side-item"><ExternalLink/> View website</a><button className="side-item" onClick={()=>{setLogged(false);setPassword("");setReady(false);setNotice("");}}><LogOut/> Sign out</button></div></aside>
 <main className="admin-main"><header className="admin-topbar"><div><span className="eyebrow">VIMU WEB STUDIO / ADMIN</span><h1>{tab==="overview"?"Overview":tab==="projects"?"Portfolio management":tab==="pricing"?"Pricing management":"Website settings"}</h1></div><div className="admin-status"><i/> Admin</div></header>
 {notice && <div className="admin-notice">{notice}<button onClick={()=>setNotice("")}><X size={14}/></button></div>}
 {tab==="overview" && <><div className="welcome-banner"><div><span className="eyebrow">YOUR DIGITAL WORKSPACE</span><h2>Make your next move count.</h2><p>Manage the projects and packages visitors see on your website.</p></div><div className="welcome-symbol"><LayoutDashboard size={52}/></div></div><div className="stat-grid"><div className="stat-card"><span>PORTFOLIO PROJECTS</span><strong>{projects.length}</strong><small>Projects currently listed</small></div><div className="stat-card"><span>PRICING PACKAGES</span><strong>{packages.length}</strong><small>Packages currently displayed</small></div><div className="stat-card"><span>WEBSITE STATUS</span><strong className="live-text">Preview</strong><small>Ready for local review</small></div></div><div className="admin-section-card"><h3>Quick actions</h3><div className="quick-actions"><button onClick={()=>{setTab("projects");setEditingProject(blankProject);}}><Plus/> Add portfolio project</button><button onClick={()=>setTab("pricing")}><Wallet/> Update package prices</button><a href="/"><ExternalLink/> Preview public website</a></div></div><div className="admin-warning"><ShieldCheck/> <span><b>Before going live:</b> use a strong admin password.</span></div></>}
 {tab==="projects" && <div className="admin-section-card"><div className="admin-card-head"><div><h3>Your projects</h3><p>Add the websites you have designed and developed.</p></div><button className="button button-primary" onClick={()=>setEditingProject(blankProject)}><Plus size={17}/> Add project</button></div><div className="admin-project-list">{projects.map(p=><div className="admin-project-row" key={p.id}><img src={p.image || "https://placehold.co/160x100/101b31/fff?text=Project"} alt=""/><div className="admin-project-info"><b>{p.title}</b><span>{p.category}</span><small>{p.url}</small></div><div className="row-actions"><button onClick={()=>setEditingProject(p)} aria-label="Edit"><Pencil/></button><button onClick={()=>saveProjects(projects.filter(x=>x.id!==p.id))} aria-label="Delete"><Trash2/></button></div></div>)}</div></div>}
 {tab==="pricing" && <div className="admin-section-card"><div className="admin-card-head"><div><h3>Website packages</h3><p>Update package names, prices and included features.</p></div><button className="button button-primary" onClick={()=>setEditingPackage(blankPackage)}><Plus size={17}/> Add package</button></div><div className="admin-package-list">{packages.map(p=><div className="admin-package-row" key={p.id}><div><b>{p.name}</b><span>LKR {p.price}</span><small>{p.features.length} included features {p.featured ? " · Featured" : ""}</small></div><div className="row-actions"><button onClick={()=>setEditingPackage(p)} aria-label="Edit"><Pencil/></button><button onClick={()=>savePackages(packages.filter(x=>x.id!==p.id))} aria-label="Delete"><Trash2/></button></div></div>)}</div></div>}
 {tab==="settings" && <div className="admin-section-card"><h3>Website settings</h3><p>These contact details are shown on the public website.</p>
 <div className="maintenance-admin"><form onSubmit={e=>{e.preventDefault();const next={...contact,whatsapp:cleanNumber(contact.whatsapp)};setContact(next);save("contact",next);}}>
 <label>WhatsApp number<input type="tel" required value={contact.whatsapp} onChange={e=>setContact({...contact,whatsapp:e.target.value})} placeholder="0771234567"/></label>
 <label>Email<input type="email" required value={contact.email} onChange={e=>setContact({...contact,email:e.target.value})}/></label>
 <label>Location text<input required value={contact.location} onChange={e=>setContact({...contact,location:e.target.value})}/></label>
 <button className="button button-primary"><Save size={16}/> Save contact details</button></form></div>
 <div className="maintenance-admin"><h3>Monthly website maintenance</h3><p>Set the monthly maintenance price range shown on the public Pricing page.</p>
 <form onSubmit={e=>{e.preventDefault();save("maintenance",maintenance);}}>
 <label>Minimum monthly price (LKR)<input value={maintenance.min} onChange={e=>setMaintenance({...maintenance,min:e.target.value})} required /></label>
 <label>Maximum monthly price (LKR)<input value={maintenance.max} onChange={e=>setMaintenance({...maintenance,max:e.target.value})} required /></label>
 <button className="button button-primary"><Save size={16}/> Save maintenance pricing</button></form></div></div>}
 </main>
 {editingProject && <div className="modal-backdrop"><form className="edit-modal" onSubmit={e=>{e.preventDefault();const item={...editingProject,id:editingProject.id||newId()};const next=projects.some(p=>p.id===item.id)?projects.map(p=>p.id===item.id?item:p):[...projects,item];saveProjects(next);setEditingProject(null);}}><div className="modal-head"><div><span className="eyebrow">PORTFOLIO</span><h2>{editingProject.id?"Edit project":"Add a project"}</h2></div><button type="button" onClick={()=>setEditingProject(null)}><X/></button></div><label>Project name<input required value={editingProject.title} onChange={e=>setEditingProject({...editingProject,title:e.target.value})}/></label><label>Category<input value={editingProject.category} onChange={e=>setEditingProject({...editingProject,category:e.target.value})}/></label><label>Description<textarea required value={editingProject.description} onChange={e=>setEditingProject({...editingProject,description:e.target.value})}/></label><label>Live website URL<input value={editingProject.url} onChange={e=>setEditingProject({...editingProject,url:e.target.value})} placeholder="https://example.com"/></label><label>Preview image URL<input value={editingProject.image} onChange={e=>setEditingProject({...editingProject,image:e.target.value})} placeholder="https://..."/></label><label>Or upload a photo<input type="file" accept="image/jpeg,image/png,image/webp" onChange={e=>upload(e.target.files?.[0])}/></label>{notice && <div className="notice">{notice}</div>}<div className="modal-actions"><button type="button" className="button button-outline" onClick={()=>setEditingProject(null)}>Cancel</button><button className="button button-primary"><Save size={16}/> Save project</button></div></form></div>}
 {editingPackage && <div className="modal-backdrop"><form className="edit-modal" onSubmit={e=>{e.preventDefault();const item={...editingPackage,id:editingPackage.id||newId()};const next=packages.some(p=>p.id===item.id)?packages.map(p=>p.id===item.id?item:p):[...packages,item];savePackages(next);setEditingPackage(null);}}><div className="modal-head"><div><span className="eyebrow">PRICING</span><h2>{editingPackage.id?"Edit package":"Add a package"}</h2></div><button type="button" onClick={()=>setEditingPackage(null)}><X/></button></div><label>Package name<input required value={editingPackage.name} onChange={e=>setEditingPackage({...editingPackage,name:e.target.value})}/></label><label>Price (LKR)<input required value={editingPackage.price} onChange={e=>setEditingPackage({...editingPackage,price:e.target.value})}/></label><label>Description<textarea value={editingPackage.description} onChange={e=>setEditingPackage({...editingPackage,description:e.target.value})}/></label><label>Features (one per line)<textarea rows={6} value={editingPackage.features.join("\n")} onChange={e=>setEditingPackage({...editingPackage,features:e.target.value.split("\n").filter(Boolean)})}/></label><label className="check-label"><input type="checkbox" checked={!!editingPackage.featured} onChange={e=>setEditingPackage({...editingPackage,featured:e.target.checked})}/> Highlight as popular package</label><div className="modal-actions"><button type="button" className="button button-outline" onClick={()=>setEditingPackage(null)}>Cancel</button><button className="button button-primary"><Save size={16}/> Save package</button></div></form></div>}
 </div>;
}
