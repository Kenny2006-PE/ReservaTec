import { ProfileRepository, UserProfile } from '../domain/Profile';
import { z } from 'zod';

const schema = z.object({
  nombre: z.string().min(1),
  apellido: z.string().min(1),
  dni: z.string().min(5),
  codigoInstitucional: z.string().min(1),
  carrera: z.string().min(1),
  tieneCondicionMedica: z.boolean().nullable(),
  condicionMedica: z.string().optional()
});

export class SaveProfileUseCase {
  constructor(private readonly repo: ProfileRepository) {}
  async execute(data: UserProfile): Promise<UserProfile> {
    schema.parse(data);
    return this.repo.saveMe({ ...data, updatedAt: new Date().toISOString() });
  }
}
