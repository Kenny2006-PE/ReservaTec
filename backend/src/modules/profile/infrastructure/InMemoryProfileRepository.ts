import { ProfileRepository, UserProfile } from '../domain/Profile';

let stored: UserProfile | null = null;

export class InMemoryProfileRepository implements ProfileRepository {
  async findMe(): Promise<UserProfile | null> {
    return stored;
  }
  async saveMe(profile: UserProfile): Promise<UserProfile> {
    stored = { ...profile };
    return stored;
  }
}

export const profileRepository = new InMemoryProfileRepository();
