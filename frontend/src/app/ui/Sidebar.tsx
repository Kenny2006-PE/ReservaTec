"use client";
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect } from 'react';

const nav = [
  { href: '/', label: 'Reservas' },
  { href: '/mi-info', label: 'Mi Info' }
];

interface SidebarProps {
  open: boolean;
  onClose(): void;
}

export function Sidebar({ open, onClose }: SidebarProps) {
  const pathname = usePathname();

  // Cerrar con ESC
  useEffect(() => {
    const handler = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [onClose]);

  return (
    <>
      {/* Backdrop mobile */}
      <div
        onClick={onClose}
        className={`fixed inset-0 bg-black/40 z-30 transition-opacity duration-300 md:hidden ${open ? 'opacity-100' : 'pointer-events-none opacity-0'}`}
      />
      <aside
        className={`sidebar z-40 fixed md:static inset-y-0 left-0 transform transition-transform duration-300 ease-[cubic-bezier(.4,0,.2,1)] shadow-lg md:shadow-none ${open ? 'translate-x-0' : '-translate-x-full md:translate-x-0'}`}
      >
        <div className="h-14 flex items-center px-4 border-b border-primary-500/30">
          <span className="font-semibold text-white tracking-wide">ReservaTec</span>
          <button onClick={onClose} className="ml-auto md:hidden text-white/80 hover:text-white focus:outline-none" aria-label="Cerrar menú">✕</button>
        </div>
        <nav className="flex-1 sidebar-nav px-2 py-4 space-y-1 overflow-y-auto">
          {nav.map(item => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={onClose}
                className={
                  'group relative flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium transition-colors ' +
                  (active ? 'active bg-white/15' : 'text-white/80 hover:bg-white/10 hover:text-white')
                }
              >
                <span>{item.label}</span>
                {active && (
                  <span className="absolute inset-y-0 left-0 w-1 bg-white rounded-r-md" aria-hidden="true" />
                )}
              </Link>
            );
          })}
        </nav>
        <div className="px-4 py-3 border-t border-primary-500/30 text-[11px]">
          <button
            onClick={onClose}
            className="w-full inline-flex items-center justify-start gap-2 text-white/80 hover:text-white hover:bg-white/10 rounded-md px-3 py-2 transition text-left"
          >
            <span>↩</span>
            <span>Cerrar Sesión</span>
          </button>
        </div>
      </aside>
    </>
  );
}