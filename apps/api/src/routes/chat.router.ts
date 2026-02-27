import { Router, Request, Response } from 'express';
import { z } from 'zod';

export const chatRouter = Router();

// Validation schema for chat completions request
const ChatRequestSchema = z.object({
    model: z.string().min(1, 'Model is required'),
    messages: z
        .array(
            z.object({
                role: z.enum(['system', 'user', 'assistant']),
                content: z.string(),
            })
        )
        .min(1, 'At least one message is required'),
    stream: z.boolean().optional().default(false),
    temperature: z.number().min(0).max(2).optional().default(1),
    max_tokens: z.number().int().positive().optional(),
});

/**
 * POST /api/v1/chat/completions
 * Proxies requests to the OpenRouter API.
 */
chatRouter.post('/completions', async (req: Request, res: Response) => {
    const parsed = ChatRequestSchema.safeParse(req.body);

    if (!parsed.success) {
        res.status(400).json({
            error: 'Invalid request body',
            details: parsed.error.flatten().fieldErrors,
        });
        return;
    }

    const apiKey = process.env.OPENROUTER_API_KEY;
    if (!apiKey) {
        res.status(500).json({ error: 'OPENROUTER_API_KEY is not configured on the server' });
        return;
    }

    try {
        const response = await fetch('https://openrouter.ai/api/v1/chat/completions', {
            method: 'POST',
            headers: {
                Authorization: `Bearer ${apiKey}`,
                'Content-Type': 'application/json',
                'HTTP-Referer': process.env.CORS_ORIGIN ?? 'http://localhost:3000',
                'X-Title': 'OpenRouter Clone',
            },
            body: JSON.stringify(parsed.data),
        });

        const data = await response.json();

        if (!response.ok) {
            res.status(response.status).json({ error: data });
            return;
        }

        res.json(data);
    } catch (err) {
        console.error('OpenRouter proxy error:', err);
        res.status(502).json({ error: 'Failed to reach OpenRouter API' });
    }
});
