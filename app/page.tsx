"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Dashboard } from "@/components/dashboard";
import { Sidebar } from "@/components/sidebar";
import { pageRoutes } from "@/components/navigation";

export default function Home() {
  const router = useRouter();
  const [activePage, setActivePage] = useState("Overview");
  const [menuOpen, setMenuOpen] = useState(false);

  const navigate = (page: string) => {
    setActivePage(page);
    router.push(pageRoutes[page] ?? "/");
  };

  return <div className="min-h-screen">
    <Sidebar activePage={activePage} onNavigate={navigate} open={menuOpen} onClose={() => setMenuOpen(false)}/>
    <Dashboard activePage={activePage} onMenuClick={() => setMenuOpen(true)}/>
  </div>;
}
