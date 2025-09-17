import { ProfileRepository, UserProfile } from '@/modules/profile/domain/Profile';

const API_BASE = process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:4000';

export class HttpProfileRepository implements ProfileRepository {
	async getMyProfile(): Promise<UserProfile | null> {
		try {
			const res = await fetch(`${API_BASE}/api/profile/me`, { cache: 'no-store' });
			if (!res.ok) return null;
			return await res.json();
		} catch {
			return null;
		}
	}

	async saveMyProfile(profile: UserProfile): Promise<UserProfile> {
		const res = await fetch(`${API_BASE}/api/profile/me`, {
			method: 'PUT',
			headers: { 'Content-Type': 'application/json' },
			body: JSON.stringify(profile)
		});
		if (!res.ok) throw new Error('Error guardando perfil');
		return res.json();
	}
}

export const profileRepository = new HttpProfileRepository();
