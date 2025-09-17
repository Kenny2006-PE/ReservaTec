export interface UserProfile {
  id?: string;
  nombre: string;
  apellido: string;
  dni: string;
  codigoInstitucional: string;
  carrera: string;
  tieneCondicionMedica: boolean | null;
  condicionMedica?: string;
  updatedAt?: string;
}

export interface ProfileRepository {
  findMe(): Promise<UserProfile | null>;
  saveMe(profile: UserProfile): Promise<UserProfile>;
}

export const emptyProfile = (): UserProfile => ({
  nombre: '',
  apellido: '',
  dni: '',
  codigoInstitucional: '',
  carrera: '',
  tieneCondicionMedica: null,
  condicionMedica: ''
});
