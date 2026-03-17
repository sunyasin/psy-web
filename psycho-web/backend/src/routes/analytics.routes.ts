import { Router } from 'express';
import { query } from 'express-validator';
import { analyticsService } from '../services/analytics.service';
import { validateMiddleware } from '../middleware/validation.middleware';
import { authMiddleware, AuthenticatedRequest } from '../middleware/auth.middleware';

const router = Router();

router.get('/', authMiddleware, async (req: AuthenticatedRequest, res) => {
  try {
    const analytics = await analyticsService.getFullAnalytics(req.user!.userId);
    res.json(analytics);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch analytics' });
  }
});

router.get(
  '/progress/:goalId',
  authMiddleware,
  [
    query('goalId').isInt(),
  ],
  validateMiddleware,
  async (req: AuthenticatedRequest, res) => {
    try {
      const goalId = parseInt(req.params.goalId);
      const progress = await analyticsService.getGoalProgress(goalId, req.user!.userId);
      res.json(progress);
    } catch (error) {
      res.status(500).json({ error: 'Failed to fetch progress' });
    }
  }
);

router.get(
  '/mood-trend',
  authMiddleware,
  [
    query('days').optional().isInt({ min: 1, max: 365 }),
  ],
  validateMiddleware,
  async (req: AuthenticatedRequest, res) => {
    try {
      const days = req.query.days ? parseInt(req.query.days as string) : 30;
      const trend = await analyticsService.getMoodTrend(req.user!.userId, days);
      res.json(trend);
    } catch (error) {
      res.status(500).json({ error: 'Failed to fetch mood trend' });
    }
  }
);

router.get(
  '/summary/:sessionId',
  authMiddleware,
  async (req: AuthenticatedRequest, res) => {
    try {
      const sessionId = parseInt(req.params.sessionId);
      const summary = await analyticsService.getSessionSummary(sessionId, req.user!.userId);
      res.json({ summary });
    } catch (error) {
      res.status(500).json({ error: 'Failed to generate summary' });
    }
  }
);

export default router;
