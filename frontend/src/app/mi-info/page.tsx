import { ProfileForm } from '@/modules/profile/ui/components/ProfileForm';

export const metadata = { title: 'Mi Información Personal | ReservaTec' };

export default function MiInfoPage() {
  return (
    <div className="max-w-4xl mx-auto">
      <h1 className="text-lg font-semibold mb-6">Mi Información Personal</h1>
      <div className="card shadow-sm">
        <div className="card-header">
          <h2 className="card-title">Completa tu perfil</h2>
          <p className="text-xs text-neutral-500 mt-1">Por favor completa tu información personal para continuar</p>
        </div>
        <div className="card-body">
          <ProfileForm />
        </div>
      </div>
    </div>
  );
}
