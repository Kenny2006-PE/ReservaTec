import { ProfileRepository, UserProfile } from '@/modules/profile/domain/Profile';

export class SaveProfileUseCase {
	constructor(private readonly repo: ProfileRepository) {}

	async execute(data: UserProfile): Promise<UserProfile> {
		// Aquí podrías validar con Zod u otras reglas de dominio
		if (!data.nombre.trim()) throw new Error('El nombre es requerido');
		if (!data.apellido.trim()) throw new Error('El apellido es requerido');
		if (!data.dni.trim()) throw new Error('El DNI es requerido');
		return this.repo.saveMyProfile(data);
	}
}
