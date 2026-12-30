"use client";

import { useState } from "react";
import Image from "next/image";
import { Activity, AppWindow, BarChart3, Boxes, ChevronDown, ChevronLeft, ChevronRight, CircleHelp, FileText, Gauge, Layers3, LayoutDashboard, LifeBuoy, ListChecks, LockKeyhole, Menu, Settings, ShieldAlert, Users, X } from "lucide-react";

const groups = [
	{ label: "WORKSPACE", items: [
		{ name: "Overview", icon: LayoutDashboard },
		{ name: "Asset Inventory", icon: Boxes, badge: "248" },
		{ name: "Vulnerability Findings", icon: ShieldAlert, badge: "1,000" },
		{ name: "Priority Queue", icon: ListChecks, badge: "18", accent: true },
		{ name: "Risk Intelligence", icon: Gauge },
		{ name: "Remediation Center", icon: Activity },
	] },
	{ label: "MANAGE", items: [
		{ name: "Policies & SLA", icon: LockKeyhole },
		{ name: "Integrations", icon: AppWindow },
		{ name: "Analytics", icon: BarChart3 },
		{ name: "Reports", icon: FileText },
	] },
	{ label: "ADMINISTRATION", items: [
		{ name: "Users", icon: Users },
		{ name: "Settings", icon: Settings },
	] },
];

type Props = { activePage: string; onNavigate: (page: string) => void; open: boolean; onClose: () => void };

export function Sidebar({ activePage, onNavigate, open, onClose }: Props) {
	const [collapsed, setCollapsed] = useState(false);
	return <>
		{open && <button aria-label="Close navigation" onClick={onClose} className="fixed inset-0 z-30 bg-foreground/30 lg:hidden" />}
		<aside className={`sidebar-panel fixed inset-y-0 left-0 z-40 flex flex-col border-r border-sidebar-border bg-sidebar text-sidebar-foreground transition-all duration-200 lg:translate-x-0 ${open ? "translate-x-0" : "-translate-x-full"} ${collapsed ? "w-[76px]" : "w-[252px]"}`}>
			<div className={`flex h-[76px] items-center border-b border-sidebar-border ${collapsed ? "justify-center" : "justify-between px-4"}`}>
				<button className="flex items-center gap-2.5 text-left" onClick={() => onNavigate("Overview")} aria-label="PRIORIS home">
					<Image src="/prioris-logo.svg" alt="PRIORIS by Cortex" width={collapsed ? 38 : 44} height={collapsed ? 38 : 44} className="h-10 w-auto object-contain" priority />
					{!collapsed && <div className="leading-none"><p className="text-[16px] font-bold tracking-[.08em] text-foreground">PRIORIS</p><p className="mt-0.5 text-[8px] font-semibold tracking-[.22em] text-muted-foreground">BY CORTEX</p></div>}
				</button>
				{!collapsed && <button className="lg:hidden" onClick={onClose} aria-label="Close menu"><X size={18}/></button>}
			</div>
			<div className={`mx-3 mt-5 flex items-center rounded-md border border-sidebar-border bg-muted py-2.5 ${collapsed ? "justify-center px-1" : "gap-3 px-3"}`}>
				<div className="grid h-8 w-8 shrink-0 place-items-center rounded-md bg-secondary text-foreground"><Layers3 size={16}/></div>
				{!collapsed && <div className="min-w-0 flex-1"><p className="truncate text-[11px] font-medium text-foreground">Acme Corporation</p><p className="mt-0.5 text-[10px] text-muted-foreground">Enterprise workspace</p></div>}
				{!collapsed && <ChevronDown size={14} className="text-muted-foreground"/>}
			</div>
			<nav className="scrollbar-hide mt-5 flex-1 overflow-y-auto px-3 pb-5">
				{groups.map((group) => <div key={group.label} className="mb-5">
					{!collapsed && <p className="mb-2 px-3 text-[9px] font-semibold tracking-[.13em] text-muted-foreground">{group.label}</p>}
					{group.items.map(({ name, icon: Icon, badge, accent }) => {
						const active = name === activePage;
						return <button key={name} onClick={() => { onNavigate(name); onClose(); }} title={collapsed ? name : undefined} className={`mb-1 flex w-full items-center gap-3 rounded-md px-3 py-[9px] text-left text-[12px] transition-colors ${active ? "bg-primary text-primary-foreground shadow-sm" : "text-muted-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"} ${collapsed ? "justify-center px-0" : ""}`}>
							<Icon size={16} strokeWidth={active ? 2.2 : 1.8} className="shrink-0"/>
							{!collapsed && <><span className="flex-1 whitespace-nowrap">{name}</span>{badge && <span className={`rounded px-1.5 py-0.5 text-[9px] ${accent ? "bg-destructive/10 text-destructive" : active ? "bg-primary-foreground/15 text-primary-foreground" : "bg-secondary text-secondary-foreground"}`}>{badge}</span>}</>}
						</button>;
					})}
				</div>)}
			</nav>
			<div className="border-t border-sidebar-border p-3">
				<div className={`mb-2 flex items-center rounded-md bg-muted p-2.5 ${collapsed ? "justify-center" : "gap-2.5"}`}>
					<div className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-primary text-[10px] font-bold text-primary-foreground">CX</div>
					{!collapsed && <div className="min-w-0 flex-1"><p className="truncate text-[11px] font-medium text-foreground">Cortex</p><p className="text-[10px] text-muted-foreground">Security admin</p></div>}
					{!collapsed && <ChevronDown size={13} className="text-muted-foreground"/>}
				</div>
			</div>
			<button onClick={() => setCollapsed(!collapsed)} className="absolute -right-3 top-[83px] hidden h-6 w-6 items-center justify-center rounded-full border border-border bg-card text-foreground shadow-sm lg:flex" aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}>{collapsed ? <ChevronRight size={13}/> : <ChevronLeft size={13}/>}</button>
		</aside>
	</>;
}

export function MobileMenuButton({ onClick }: { onClick: () => void }) {
	return <button onClick={onClick} className="grid h-9 w-9 place-items-center rounded-md border border-border bg-card text-foreground lg:hidden" aria-label="Open navigation"><Menu size={18}/></button>;
}
