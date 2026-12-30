"use client";

import { useState } from "react";
import { notFound, useParams, useRouter } from "next/navigation";
import { Dashboard } from "@/components/dashboard";
import { Sidebar } from "@/components/sidebar";
import { pageRoutes, routePages } from "@/components/navigation";

export default function SectionRoute() {
  const router = useRouter();
  const params = useParams<{ section: string }>();
  const route = `/${params.section}`;
  const activePage = routePages[route];
  const [menuOpen, setMenuOpen] = useState(false);

  if (!activePage || activePage === "Overview") notFound();

  const navigate = (page: string) => {
    router.push(pageRoutes[page] ?? "/");
  };

  return <div className="min-h-screen">
    <Sidebar activePage={activePage} onNavigate={navigate} open={menuOpen} onClose={() => setMenuOpen(false)} />
    <Dashboard activePage={activePage} onMenuClick={() => setMenuOpen(true)} />
  </div>;
}
