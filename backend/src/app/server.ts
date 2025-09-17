import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import { profileRouter } from '../modules/profile/interfaces/profile.routes';

const app = express();
app.use(cors());
app.use(express.json());

app.get('/health', (_req, res) => res.json({ status: 'ok', ts: Date.now() }));
app.use('/api/profile', profileRouter);

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => {
  console.log(`Backend running on http://localhost:${PORT}`);
});
