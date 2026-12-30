"use client";

import Image from "next/image";
import { ChevronDown, Menu, X } from "lucide-react";
import { CompassNav, type CompassNavItem } from "@/components/compass-nav";

const navigationItems: CompassNavItem[] = [
	{ id: "Overview", label: "Overview" },
	{ id: "Asset Inventory", label: "Asset Inventory" },
	{ id: "Vulnerability Findings", label: "Vulnerability Findings" },
	{ id: "Priority Queue", label: "Priority Queue" },
	{ id: "Risk Intelligence", label: "Risk Intelligence" },
	{ id: "Remediation Center", label: "Remediation Center" },
	{ id: "Policies & SLA", label: "Policies & SLA" },
	{ id: "Integrations", label: "Integrations" },
	{ id: "Analytics", label: "Analytics" },
	{ id: "Reports", label: "Reports" },
	{ id: "Users", label: "Users" },
	{ id: "Settings", label: "Settings" },
];

type Props = { activePage: string; onNavigate: (page: string) => void; open: boolean; onClose: () => void };

export function Sidebar({ activePage, onNavigate, open, onClose }: Props) {
	return <>
		{open && <button aria-label="Close navigation" onClick={onClose} className="fixed inset-0 z-30 bg-foreground/30 lg:hidden" />}
		<aside className={`sidebar-rail fixed inset-y-0 left-0 z-40 flex flex-col border-r border-sidebar-border bg-sidebar text-sidebar-foreground transition-all duration-200 lg:translate-x-0 ${open ? "translate-x-0 w-[220px]" : "-translate-x-full w-[220px]"}`}>
			<div className="flex h-[76px] shrink-0 items-center justify-between border-b border-sidebar-border px-4">
				<button className="flex items-center gap-2.5 text-left" onClick={() => onNavigate("Overview")} aria-label="PRIORIS home">
					<div className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-border bg-card card-shadow">
						<Image src="/prioris-logo.svg" alt="PRIORIS" width={44} height={44} className="h-8 w-8 object-contain" priority />
					</div>
					<div className="leading-none"><p className="text-[16px] font-bold tracking-[.08em] text-foreground">PRIORIS</p><p className="mt-0.5 text-[8px] font-semibold tracking-[.22em] text-muted-foreground">BY CORTEX</p></div>
				</button>
				<button className="lg:hidden" onClick={onClose} aria-label="Close menu"><X size={18}/></button>
			</div>

			<div className="mx-3 mt-4 flex shrink-0 items-center gap-3 rounded-full border border-sidebar-border bg-muted py-2 px-3">
				<div className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-primary text-[10px] font-bold text-primary-foreground">A</div>
				<div className="min-w-0 flex-1"><p className="truncate text-[11px] font-medium text-foreground">Acme Corporation</p><p className="mt-0.5 text-[10px] text-muted-foreground">Enterprise workspace</p></div>
				<ChevronDown size={14} className="text-muted-foreground"/>
			</div>

			<nav className="mt-3 flex-1 overflow-hidden px-3" aria-label="Primary navigation">
				<CompassNav items={navigationItems} activeId={activePage} onChange={(id) => { onNavigate(id); onClose(); }} />
			</nav>

			<div className="shrink-0 border-t border-sidebar-border p-3">
				<div className="flex items-center gap-2.5 rounded-full bg-muted p-1.5">
					<div className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-primary text-[10px] font-bold text-primary-foreground">CX</div>
					<div className="min-w-0 flex-1"><p className="truncate text-[11px] font-medium text-foreground">Cortex</p><p className="text-[10px] text-muted-foreground">Security admin</p></div>
					<ChevronDown size={13} className="text-muted-foreground"/>
				</div>
			</div>
		</aside>
	</>;
}

export function MobileMenuButton({ onClick }: { onClick: () => void }) {
	return <button onClick={onClick} className="grid h-9 w-9 place-items-center rounded-md border border-border bg-card text-foreground lg:hidden" aria-label="Open navigation"><Menu size={18}/></button>;
}
