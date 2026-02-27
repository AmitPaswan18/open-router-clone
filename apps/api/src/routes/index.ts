import { Router } from 'express';
import { modelsRouter } from './models.router';
import { chatRouter } from './chat.router';

export const router = Router();

router.use('/models', modelsRouter);
router.use('/chat', chatRouter);

router.get('/', (_req, res) => {
    res.json({
        message: 'OpenRouter Clone API v1',
        endpoints: {
            models: '/api/v1/models',
            chat: '/api/v1/chat/completions',
        },
    });
});
