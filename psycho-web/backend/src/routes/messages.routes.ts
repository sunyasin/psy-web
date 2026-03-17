import { Router } from 'express';
import { body } from 'express-validator';
import { messagesService, sessionsService } from '../services/supabase.service';
import { llmService } from '../services/llm.service';
import { moderationService } from '../services/moderation.service';
import { contextService } from '../services/context.service';
import { validateMiddleware } from '../middleware/validation.middleware';
import { authMiddleware, AuthenticatedRequest } from '../middleware/auth.middleware';

const router = Router();

router.post(
  '/',
  authMiddleware,
  [
    body('content').trim().notEmpty(),
    body('sessionId').isInt(),
    body('goalId').optional().isInt(),
  ],
  validateMiddleware,
  async (req: AuthenticatedRequest, res) => {
    try {
      const { content, sessionId, goalId } = req.body;
      const userId = req.user!.userId;

      // Get session
      const session = await sessionsService.getById(sessionId, userId);
      if (!session) {
        return res.status(404).json({ error: 'Session not found' });
      }

      // Check for crisis
      const moderation = await moderationService.checkContent(content);
      if (moderation.isCrisis) {
        // Save user message
        const userMessage = await messagesService.create({
          user_id: userId,
          goal_id: goalId,
          session_id: sessionId,
          role: 'user',
          content,
        });

        // Return crisis response
        return res.json({
          ...userMessage,
          crisis: true,
          crisisMessage: moderation.recommendation,
        });
      }

      // Save user message
      const userMessage = await messagesService.create({
        user_id: userId,
        goal_id: goalId,
        session_id: sessionId,
        role: 'user',
        content,
      });

      // Get conversation history
      const messages = await messagesService.getBySession(sessionId, userId);
      const chatHistory = messages.map((m: Record<string, unknown>) => ({
        role: m.role as 'user' | 'assistant',
        content: m.content as string,
      }));

      // Build context
      const context = await contextService.buildContext(userId, goalId, sessionId);
      const contextMessage = context 
        ? { role: 'system' as const, content: `Контекст: ${context}` }
        : null;

      // Get LLM response
      const responseContent = await llmService.chat(
        contextMessage ? [contextMessage, ...chatHistory] : chatHistory,
        session.session_type
      );

      // Save assistant message
      const assistantMessage = await messagesService.create({
        user_id: userId,
        goal_id: goalId,
        session_id: sessionId,
        role: 'assistant',
        content: responseContent,
      });

      res.json(assistantMessage);
    } catch (error) {
      console.error('Message error:', error);
      res.status(500).json({ error: 'Failed to process message' });
    }
  }
);

router.delete('/:id', authMiddleware, async (req: AuthenticatedRequest, res) => {
  try {
    await messagesService.delete(parseInt(req.params.id), req.user!.userId);
    res.status(204).send();
  } catch (error) {
    res.status(500).json({ error: 'Failed to delete message' });
  }
});

export default router;
