import { Router } from 'express';
import jwt from 'jsonwebtoken';
import { body } from 'express-validator';
import { config } from '../config';
import { usersService } from '../services/supabase.service';
import { validateMiddleware } from '../middleware/validation.middleware';
import { authMiddleware, AuthenticatedRequest } from '../middleware/auth.middleware';

const router = Router();

router.post(
  '/register',
  [
    body('email').isEmail().normalizeEmail(),
    body('password').isLength({ min: 6 }),
    body('privacyConsent').isBoolean(),
  ],
  validateMiddleware,
  async (req, res) => {
    try {
      const { email, password, username, firstName, lastName, privacyConsent } = req.body;
      
      // For now, we'll create a simple JWT token
      // In production, this would integrate with Supabase Auth
      const userId = `user_${Date.now()}`;
      
      // Create user in database
      const user = await usersService.create({ id: userId, email });
      
      const token = jwt.sign(
        { userId: user.id, email: user.email },
        config.jwt.secret,
        { expiresIn: config.jwt.expiresIn }
      );

      res.status(201).json({
        token,
        user: {
          id: user.id,
          email: user.email,
          username: user.username,
          firstName: user.first_name,
          lastName: user.last_name,
          languageCode: user.language_code,
          privacyConsent: user.privacy_consent,
          createdAt: user.created_at,
          lastActive: user.last_active,
        },
      });
    } catch (error) {
      console.error('Registration error:', error);
      res.status(500).json({ error: 'Registration failed' });
    }
  }
);

router.post(
  '/login',
  [
    body('email').isEmail().normalizeEmail(),
    body('password').isLength({ min: 6 }),
  ],
  validateMiddleware,
  async (req, res) => {
    try {
      const { email, password } = req.body;
      
      // For demo purposes, create user if doesn't exist
      let user;
      try {
        const { data } = await require('../services/supabase.service').getSupabase()
          .from('users')
          .select('*')
          .eq('email', email)
          .single();
        user = data;
      } catch {
        user = null;
      }

      if (!user) {
        // Create user for demo
        const userId = `user_${Date.now()}`;
        user = await usersService.create({ id: userId, email });
      }

      const token = jwt.sign(
        { userId: user.id, email: user.email },
        config.jwt.secret,
        { expiresIn: config.jwt.expiresIn }
      );

      res.json({
        token,
        user: {
          id: user.id,
          email: user.email,
          username: user.username,
          firstName: user.first_name,
          lastName: user.last_name,
          languageCode: user.language_code,
          privacyConsent: user.privacy_consent,
          createdAt: user.created_at,
          lastActive: user.last_active,
        },
      });
    } catch (error) {
      console.error('Login error:', error);
      res.status(500).json({ error: 'Login failed' });
    }
  }
);

router.post('/logout', authMiddleware, async (req, res) => {
  res.json({ message: 'Logged out successfully' });
});

router.post('/refresh', authMiddleware, async (req: AuthenticatedRequest, res) => {
  try {
    const token = jwt.sign(
      { userId: req.user!.userId, email: req.user!.email },
      config.jwt.secret,
      { expiresIn: config.jwt.expiresIn }
    );
    res.json({ token });
  } catch (error) {
    res.status(500).json({ error: 'Token refresh failed' });
  }
});

router.get('/me', authMiddleware, async (req: AuthenticatedRequest, res) => {
  try {
    const user = await usersService.getById(req.user!.userId);
    res.json({
      id: user.id,
      email: user.email,
      username: user.username,
      firstName: user.first_name,
      lastName: user.last_name,
      languageCode: user.language_code,
      privacyConsent: user.privacy_consent,
      createdAt: user.created_at,
      lastActive: user.last_active,
    });
  } catch (error) {
    res.status(404).json({ error: 'User not found' });
  }
});

export default router;
