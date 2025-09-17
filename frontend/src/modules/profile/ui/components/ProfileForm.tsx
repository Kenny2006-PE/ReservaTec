"use client";
import React, { useEffect, useState } from 'react';
import { emptyProfile, UserProfile } from '@/modules/profile/domain/Profile';
import { profileRepository } from '@/modules/profile/infrastructure/http/profileRepository';
import { SaveProfileUseCase } from '@/modules/profile/application/use-cases/saveProfile';
import { clsx } from 'clsx';

const saveProfile = new SaveProfileUseCase(profileRepository);

interface FormState {
  data: UserProfile;
  loading: boolean;
  saving: boolean;
  error: string | null;
  success: boolean;
}

const carreras = [
  'Ingeniería de Sistemas',
  'Ingeniería Industrial',
  'Administración',
  'Arquitectura',
  'Diseño Gráfico'
];

export function ProfileForm() {
  const [state, setState] = useState<FormState>({
    data: emptyProfile(),
    loading: true,
    saving: false,
    error: null,
    success: false,
  });

  useEffect(() => {
    let mounted = true;
    profileRepository.getMyProfile().then(p => {
      if (mounted) {
        setState(s => ({ ...s, data: p ?? emptyProfile(), loading: false }));
      }
    });
    return () => { mounted = false; };
  }, []);

  const update = (patch: Partial<UserProfile>) => {
    setState(s => ({ ...s, data: { ...s.data, ...patch }, success: false, error: null }));
  };

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setState(s => ({ ...s, saving: true, error: null, success: false }));
    try {
      const saved = await saveProfile.execute(state.data);
      setState(s => ({ ...s, data: saved, saving: false, success: true }));
    } catch (err: any) {
      setState(s => ({ ...s, saving: false, error: err.message || 'Error inesperado' }));
    }
  };

  if (state.loading) {
    return <div className="animate-pulse text-sm text-neutral-500">Cargando perfil...</div>;
  }

  const d = state.data;
  const showCondicion = d.tieneCondicionMedica === true;

  return (
  <form onSubmit={onSubmit} className="space-y-6" noValidate>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="flex flex-col gap-1">
          <label className="text-xs font-medium uppercase tracking-wide text-neutral-600">Nombre</label>
          <input
            className="input"
            value={d.nombre}
            onChange={e => update({ nombre: e.target.value })}
            placeholder="John"
            required
          />
        </div>
        <div className="flex flex-col gap-1">
          <label className="text-xs font-medium uppercase tracking-wide text-neutral-600">Apellido</label>
          <input
            className="input"
            value={d.apellido}
            onChange={e => update({ apellido: e.target.value })}
            placeholder="Perez"
            required
          />
        </div>
        <div className="flex flex-col gap-1">
          <label className="text-xs font-medium uppercase tracking-wide text-neutral-600">DNI</label>
          <input
            className="input"
            value={d.dni}
            onChange={e => update({ dni: e.target.value })}
            placeholder="00000000"
            required
          />
        </div>
        <div className="flex flex-col gap-1">
          <label className="text-xs font-medium uppercase tracking-wide text-neutral-600">Código Institucional</label>
            <input
              className="input"
              value={d.codigoInstitucional}
              onChange={e => update({ codigoInstitucional: e.target.value })}
              placeholder="ABC123"
              required
            />
        </div>
        <div className="flex flex-col gap-1 md:col-span-2">
          <label className="text-xs font-medium uppercase tracking-wide text-neutral-600">Carrera</label>
          <select
            className="input"
            value={d.carrera}
            onChange={e => update({ carrera: e.target.value })}
            required
          >
            <option value="">Seleccione...</option>
            {carreras.map(c => <option key={c} value={c}>{c}</option>)}
          </select>
        </div>
      </div>

      <div className="space-y-3">
        <span className="block text-xs font-medium uppercase tracking-wide text-neutral-600">¿Tiene alguna condición médica?</span>
        <div className="flex items-center gap-6 text-sm">
          <label className="flex items-center gap-2">
            <input
              type="radio"
              name="condicion"
              checked={d.tieneCondicionMedica === true}
              onChange={() => update({ tieneCondicionMedica: true })}
            />
            <span>Sí</span>
          </label>
          <label className="flex items-center gap-2">
            <input
              type="radio"
              name="condicion"
              checked={d.tieneCondicionMedica === false}
              onChange={() => update({ tieneCondicionMedica: false, condicionMedica: '' })}
            />
            <span>No</span>
          </label>
        </div>
        {showCondicion && (
          <div className="flex flex-col gap-1 max-w-md">
            <label className="text-xs font-medium uppercase tracking-wide text-neutral-600">Indicar el tipo de condición</label>
            <input
              className="input"
              value={d.condicionMedica}
              onChange={e => update({ condicionMedica: e.target.value })}
              placeholder="Ej: Asma"
            />
          </div>
        )}
      </div>

      {state.error && <p className="text-sm text-red-600">{state.error}</p>}
      {state.success && <p className="text-sm text-green-600">Información guardada</p>}

      <div className="pt-2">
        <button
          type="submit"
          disabled={state.saving}
          className={clsx(
            'w-full inline-flex items-center justify-center rounded-md px-6 h-10 text-sm font-medium bg-neutral-900 hover:bg-neutral-800 text-white shadow-sm transition disabled:opacity-50 disabled:cursor-not-allowed',
            state.saving && 'animate-pulse'
          )}
        >
          {state.saving ? 'Guardando...' : 'Guardar información'}
        </button>
      </div>
    </form>
  );
}
