export default function HomePage() {
	return (
		<div className="space-y-4">
			<p className="text-sm text-neutral-600">Bienvenido a ReservaTec. Selecciona una opción del menú lateral.</p>
			<div className="grid gap-4 md:grid-cols-3">
				<div className="card p-4 flex flex-col gap-2">
					<h3 className="font-medium">Mi Información</h3>
					<p className="text-xs text-neutral-500">Completa tu perfil personal.</p>
					<a href="/mi-info" className="text-primary-600 text-xs font-medium hover:underline">Ir al formulario →</a>
				</div>
				<div className="card p-4 flex flex-col gap-2 opacity-60">
					<h3 className="font-medium">Reservas</h3>
					<p className="text-xs text-neutral-500">Módulo próximo.</p>
					<span className="text-[11px] font-semibold bg-neutral-200 rounded px-2 py-0.5 w-max">Próximamente</span>
				</div>
			</div>
		</div>
	);
}
