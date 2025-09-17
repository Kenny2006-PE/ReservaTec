import { Router } from 'express';
import { profileRepository } from '../infrastructure/InMemoryProfileRepository';
import { SaveProfileUseCase } from '../application/SaveProfile';

const router = Router();
const saveProfile = new SaveProfileUseCase(profileRepository);

router.get('/me', async (_req, res) => {
  const me = await profileRepository.findMe();
  if (!me) return res.status(204).send();
  res.json(me);
});

router.put('/me', async (req, res) => {
  try {
    const saved = await saveProfile.execute(req.body);
    res.json(saved);
  } catch (err: any) {
    res.status(400).json({ error: err.message });
  }
});

export { router as profileRouter };
