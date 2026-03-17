import { Router } from 'express';
import { body } from 'express-validator';
import { goalsService } from '../services/supabase.service';
import { validateMiddleware } from '../middleware/validation.middleware';
import { authMiddleware, AuthenticatedRequest } from '../middleware/auth.middleware';

const router = Router();

router.get('/', authMiddleware, async (req: AuthenticatedRequest, res) => {
  try {
    const goals = await goalsService.getAll(req.user!.userId);
    res.json(goals.map((goal: Record<string, unknown>) => ({
      id: goal.id,
      userId: goal.user_id,
      title: goal.title,
      description: goal.description,
      status: goal.status,
      progress: goal.progress,
      obstacles: goal.obstacles,
      keyEvents: goal.key_events,
      createdAt: goal.created_at,
      updatedAt: goal.updated_at,
    })));
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch goals' });
  }
});

router.get('/:id', authMiddleware, async (req: AuthenticatedRequest, res) => {
  try {
    const goal = await goalsService.getById(parseInt(req.params.id), req.user!.userId);
    res.json({
      id: goal.id,
      userId: goal.user_id,
      title: goal.title,
      description: goal.description,
      status: goal.status,
      progress: goal.progress,
      obstacles: goal.obstacles,
      keyEvents: goal.key_events,
      createdAt: goal.created_at,
      updatedAt: goal.updated_at,
    });
  } catch (error) {
    res.status(404).json({ error: 'Goal not found' });
  }
});

router.post(
  '/',
  authMiddleware,
  [
    body('title').trim().notEmpty().isLength({ max: 200 }),
    body('description').optional().trim(),
  ],
  validateMiddleware,
  async (req: AuthenticatedRequest, res) => {
    try {
      const { title, description } = req.body;
      const goal = await goalsService.create(req.user!.userId, { title, description });
      res.status(201).json({
        id: goal.id,
        userId: goal.user_id,
        title: goal.title,
        description: goal.description,
        status: goal.status,
        progress: goal.progress,
        obstacles: goal.obstacles,
        keyEvents: goal.key_events,
        createdAt: goal.created_at,
        updatedAt: goal.updated_at,
      });
    } catch (error) {
      res.status(500).json({ error: 'Failed to create goal' });
    }
  }
);

router.put('/:id', authMiddleware, async (req: AuthenticatedRequest, res) => {
  try {
    const goal = await goalsService.update(
      parseInt(req.params.id),
      req.user!.userId,
      req.body
    );
    res.json({
      id: goal.id,
      userId: goal.user_id,
      title: goal.title,
      description: goal.description,
      status: goal.status,
      progress: goal.progress,
      obstacles: goal.obstacles,
      keyEvents: goal.key_events,
      createdAt: goal.created_at,
      updatedAt: goal.updated_at,
    });
  } catch (error) {
    res.status(500).json({ error: 'Failed to update goal' });
  }
});

router.delete('/:id', authMiddleware, async (req: AuthenticatedRequest, res) => {
  try {
    await goalsService.delete(parseInt(req.params.id), req.user!.userId);
    res.status(204).send();
  } catch (error) {
    res.status(500).json({ error: 'Failed to delete goal' });
  }
});

router.patch('/:id/progress', authMiddleware, async (req: AuthenticatedRequest, res) => {
  try {
    const { progress } = req.body;
    if (typeof progress !== 'number' || progress < 0 || progress > 100) {
      return res.status(400).json({ error: 'Invalid progress value' });
    }
    
    const goal = await goalsService.update(
      parseInt(req.params.id),
      req.user!.userId,
      { progress }
    );
    res.json({ progress: goal.progress });
  } catch (error) {
    res.status(500).json({ error: 'Failed to update progress' });
  }
});

export default router;
