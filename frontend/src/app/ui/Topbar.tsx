"use client";
import React from 'react';

interface TopbarProps { onOpenSidebar(): void; }
export function Topbar({ onOpenSidebar }: TopbarProps) {
  return (
    <header className="topbar">
      <button
        onClick={onOpenSidebar}
        className="md:hidden mr-2 inline-flex h-9 w-9 items-center justify-center rounded-md border border-neutral-300 bg-white text-neutral-600 hover:bg-neutral-100 focus:outline-none focus:ring-2 focus:ring-primary-400"
        aria-label="Abrir menú"
      >
        ☰
      </button>
      {/* El título ahora se define dentro de cada página */}
      <div className="ml-auto flex items-center gap-3">
        <div className="flex items-center gap-2 bg-white border border-neutral-200 rounded-full pl-2 pr-3 h-9">
          <span className="text-xs text-neutral-600 hidden sm:inline">Usuario Demo</span>
          <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-primary-600 text-white text-[11px] font-semibold">UD</span>
        </div>
      </div>
    </header>
  );
}