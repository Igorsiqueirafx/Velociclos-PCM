const express = require('express');
const { validateBody } = require('../middleware/validation');
const { rateLimit } = require('../middleware/rateLimiter');
const { logError } = require('../middleware/logger');
const { authMiddleware } = require('../middleware/auth');
const { metric } = require('@vercel/functions');
const router = express.Router();

const leadRateLimit = rateLimit({ windowMs: 60000, max: 5 });

module.exports = (subscribersRepo) => {
  router.get('/', authMiddleware, async (req, res) => {
    try {
      const data = await subscribersRepo.findAll({ orderBy: 'created_at', ascending: false });
      res.json(data);
    } catch (error) {
      logError('leads:list', error);
      res.status(500).json({ error: 'Failed to fetch leads' });
    }
  });

  router.post('/access-check', authMiddleware, validateBody(['email']), async (req, res) => {
    try {
      const email = typeof req.body.email === 'string' ? req.body.email.trim() : '';
      if (!email || !email.includes('@')) {
        return res.status(400).json({ error: 'Email inválido' });
      }

      const subscriber = await subscribersRepo.findByEmail(email);
      return res.json({ hasAccess: Boolean(subscriber) });
    } catch (error) {
      logError('leads:access-check', error);
      return res.status(500).json({ error: 'Failed to check download access' });
    }
  });

  router.post('/', leadRateLimit, validateBody(['email']), async (req, res) => {
    const startedAt = Date.now();
    let outcome = 'error';

    try {
      const { email, name, phone, utm_campaign, utm_source, utm_medium, utm_content } = req.body;
      if (!email || !email.includes('@')) {
        outcome = 'invalid';
        return res.status(400).json({ error: 'Email inválido' });
      }

      const existing = await subscribersRepo.findByEmail(email);
      if (existing) {
        const updated = await subscribersRepo.update(existing.id, {
          name: name || existing.name,
          phone: phone || existing.phone,
          utm_campaign: utm_campaign || existing.utm_campaign,
          utm_source: utm_source || existing.utm_source,
          utm_medium: utm_medium || existing.utm_medium,
          utm_content: utm_content || existing.utm_content,
          ip_address: req.headers['x-forwarded-for']?.split(',')[0]?.trim() || req.headers['x-real-ip'] || null,
          user_agent: req.headers['user-agent'] || null,
        });
        outcome = 'success';
        return res.json(updated);
      }

      const data = await subscribersRepo.create({
        email,
        name: name || null,
        phone: phone || null,
        utm_campaign: utm_campaign || null,
        utm_source: utm_source || 'website',
        utm_medium: utm_medium || null,
        utm_content: utm_content || null,
        source: utm_source || 'lead-capture',
        ip_address: req.headers['x-forwarded-for']?.split(',')[0]?.trim() || req.headers['x-real-ip'] || null,
        user_agent: req.headers['user-agent'] || null,
      });
      outcome = 'success';
      res.status(201).json({ success: true, message: 'Lead salvo com sucesso!', data });
    } catch (error) {
      logError('leads:create', error);
      res.status(500).json({ error: 'Failed to save lead' });
    } finally {
      metric('leads.capture.requests', 1, { outcome });
      metric('leads.capture.duration_ms', Date.now() - startedAt, { outcome });
    }
  });

  return router;
};
