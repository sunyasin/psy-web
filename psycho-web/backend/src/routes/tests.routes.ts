import { Router } from 'express';
import { body } from 'express-validator';
import { testsService } from '../services/supabase.service';
import { validateMiddleware } from '../middleware/validation.middleware';
import { authMiddleware, AuthenticatedRequest } from '../middleware/auth.middleware';

const router = Router();

router.get('/', authMiddleware, async (req: AuthenticatedRequest, res) => {
  try {
    const tests = await testsService.getAll(req.user!.userId);
    res.json(tests.map((t: Record<string, unknown>) => ({
      id: t.id,
      userId: t.user_id,
      goalId: t.goal_id,
      testType: t.test_type,
      score: t.score,
      answers: t.answers,
      results: t.results,
      context: t.context,
      completedAt: t.completed_at,
    })));
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch tests' });
  }
});

router.post(
  '/',
  authMiddleware,
  [
    body('testType').isIn(['PHQ9', 'GAD7', 'custom']),
    body('score').optional().isInt({ min: 0 }),
    body('answers').isObject(),
    body('context').isIn(['initial', 'progress_check', 'final']),
  ],
  validateMiddleware,
  async (req: AuthenticatedRequest, res) => {
    try {
      const { goalId, testType, score, answers, context } = req.body;
      const test = await testsService.create({
        user_id: req.user!.userId,
        goal_id: goalId,
        test_type: testType,
        score,
        answers,
        context,
      });
      res.status(201).json({
        id: test.id,
        userId: test.user_id,
        goalId: test.goal_id,
        testType: test.test_type,
        score: test.score,
        answers: test.answers,
        results: test.results,
        context: test.context,
        completedAt: test.completed_at,
      });
    } catch (error) {
      res.status(500).json({ error: 'Failed to save test result' });
    }
  }
);

export default router;
