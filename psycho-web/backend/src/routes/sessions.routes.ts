import { Router } from 'express';
import { body } from 'express-validator';
import { sessionsService, messagesService } from '../services/supabase.service';
import { llmService } from '../services/llm.service';
import { contextService } from '../services/context.service';
import { moderationService } from '../services/moderation.service';
import { validateMiddleware } from '../middleware/validation.middleware';
import { authMiddleware, AuthenticatedRequest } from '../middleware/auth.middleware';

const router = Router();

router.get('/active', authMiddleware, async (req: AuthenticatedRequest, res) => {
  try {
    const session = await sessionsService.getActive(req.user!.userId);
    if (!session) {
      return res.json(null);
    }
    res.json({
      id: session.id,
      userId: session.user_id,
      goalId: session.goal_id,
      startTime: session.start_time,
      endTime: session.end_time,
      summary: session.summary,
      moodStart: session.mood_start,
      moodEnd: session.mood_end,
      sessionType: session.session_type,
      autoDetected: session.auto_detected,
      isActive: session.is_active,
    });
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch active session' });
  }
});

router.post(
  '/',
  authMiddleware,
  [
    body('goalId').optional().isInt(),
    body('sessionType').optional().isIn(['PST', 'CBT', 'free', 'crisis']),
    body('moodStart').optional().isInt({ min: 1, max: 10 }),
  ],
  validateMiddleware,
  async (req: AuthenticatedRequest, res) => {
    try {
      const { goalId, sessionType, moodStart } = req.body;
      
      // End any existing active session
      const activeSession = await sessionsService.getActive(req.user!.userId);
      if (activeSession) {
        await sessionsService.end(activeSession.id, req.user!.userId, {});
      }
      
      const session = await sessionsService.create(req.user!.userId, {
        goal_id: goalId,
        session_type: sessionType || 'free',
        mood_start: moodStart,
      });
      
      // Generate welcome message
      const welcomeMessage = contextService.generateWelcomeMessage(sessionType);
      
      // Save welcome message
      await messagesService.create({
        user_id: req.user!.userId,
        goal_id: goalId,
        session_id: session.id,
        role: 'assistant',
        content: welcomeMessage,
      });
      
      res.status(201).json({
        id: session.id,
        userId: session.user_id,
        goalId: session.goal_id,
        startTime: session.start_time,
        moodStart: session.mood_start,
        sessionType: session.session_type,
        autoDetected: session.auto_detected,
        isActive: session.is_active,
      });
    } catch (error) {
      res.status(500).json({ error: 'Failed to create session' });
    }
  }
);

router.get('/:id', authMiddleware, async (req: AuthenticatedRequest, res) => {
  try {
    const session = await sessionsService.getById(parseInt(req.params.id), req.user!.userId);
    res.json({
      id: session.id,
      userId: session.user_id,
      goalId: session.goal_id,
      startTime: session.start_time,
      endTime: session.end_time,
      summary: session.summary,
      moodStart: session.mood_start,
      moodEnd: session.mood_end,
      sessionType: session.session_type,
      autoDetected: session.auto_detected,
      isActive: session.is_active,
    });
  } catch (error) {
    res.status(404).json({ error: 'Session not found' });
  }
});

router.put('/:id/end', authMiddleware, async (req: AuthenticatedRequest, res) => {
  try {
    const { summary, moodEnd } = req.body;
    const session = await sessionsService.end(
      parseInt(req.params.id),
      req.user!.userId,
      { summary, mood_end: moodEnd }
    );
    res.json({
      id: session.id,
      endTime: session.end_time,
      summary: session.summary,
      moodEnd: session.mood_end,
      isActive: session.is_active,
    });
  } catch (error) {
    res.status(500).json({ error: 'Failed to end session' });
  }
});

router.get('/:id/messages', authMiddleware, async (req: AuthenticatedRequest, res) => {
  try {
    const messages = await messagesService.getBySession(
      parseInt(req.params.id),
      req.user!.userId
    );
    res.json(messages.map((m: Record<string, unknown>) => ({
      id: m.id,
      userId: m.user_id,
      goalId: m.goal_id,
      sessionId: m.session_id,
      role: m.role,
      content: m.content,
      tokens: m.tokens,
      createdAt: m.created_at,
    })));
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch messages' });
  }
});

export default router;
