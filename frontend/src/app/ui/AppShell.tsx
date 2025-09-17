"use client";
import React, { useState } from 'react';
import { Sidebar } from '@/app/ui/Sidebar';
import { Topbar } from '@/app/ui/Topbar';

export function AppShell({ children }: { children: React.ReactNode }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="app-shell">
      <Sidebar open={open} onClose={() => setOpen(false)} />
      <div className="flex-1 flex flex-col min-w-0 md:pl-0">
        <Topbar onOpenSidebar={() => setOpen(true)} />
        <main className="flex-1 p-4 md:p-8 overflow-x-hidden">
          {children}
        </main>
      </div>
    </div>
  );
}