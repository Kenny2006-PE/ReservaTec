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

export const emptyProfile = (): UserProfile => ({
	nombre: '',
	apellido: '',
	dni: '',
	codigoInstitucional: '',
	carrera: '',
	tieneCondicionMedica: null,
	condicionMedica: ''
});

export interface ProfileRepository {
	getMyProfile(): Promise<UserProfile | null>;
	saveMyProfile(profile: UserProfile): Promise<UserProfile>;
}
