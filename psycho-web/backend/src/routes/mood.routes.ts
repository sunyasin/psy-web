import { Router } from 'express';
import { body, query } from 'express-validator';
import { moodService } from '../services/supabase.service';
import { validateMiddleware } from '../middleware/validation.middleware';
import { authMiddleware, AuthenticatedRequest } from '../middleware/auth.middleware';

const router = Router();

router.get(
  '/',
  authMiddleware,
  [
    query('goalId').optional().isInt(),
  ],
  validateMiddleware,
  async (req: AuthenticatedRequest, res) => {
    try {
      const goalId = req.query.goalId ? parseInt(req.query.goalId as string) : undefined;
      const moodEntries = await moodService.getHistory(req.user!.userId, goalId);
      res.json(moodEntries.map((m: Record<string, unknown>) => ({
        id: m.id,
        userId: m.user_id,
        goalId: m.goal_id,
        mood: m.mood,
        note: m.note,
        tags: m.tags,
        timestamp: m.timestamp,
      })));
    } catch (error) {
      res.status(500).json({ error: 'Failed to fetch mood history' });
    }
  }
);

router.post(
  '/',
  authMiddleware,
  [
    body('mood').isInt({ min: 1, max: 10 }),
    body('note').optional().trim(),
    body('goalId').optional().isInt(),
  ],
  validateMiddleware,
  async (req: AuthenticatedRequest, res) => {
    try {
      const { mood, note, goalId } = req.body;
      const entry = await moodService.track(req.user!.userId, {
        mood,
        note,
        goal_id: goalId,
      });
      res.status(201).json({
        id: entry.id,
        userId: entry.user_id,
        goalId: entry.goal_id,
        mood: entry.mood,
        note: entry.note,
        tags: entry.tags,
        timestamp: entry.timestamp,
      });
    } catch (error) {
      res.status(500).json({ error: 'Failed to track mood' });
    }
  }
);

export default router;
