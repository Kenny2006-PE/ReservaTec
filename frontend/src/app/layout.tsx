import '@/app/globals.css';
import React from 'react';
import { AppShell } from '@/app/ui/AppShell';

export const metadata = {
	title: 'ReservaTec',
	description: 'Sistema de reservas',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
	return (
		<html lang="es" className="h-full">
			<body className="min-h-full font-sans">
				<AppShell>{children}</AppShell>
			</body>
		</html>
	);
}
