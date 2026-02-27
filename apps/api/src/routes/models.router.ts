import { Router } from 'express';

export const modelsRouter = Router();

// Mock model data — to be replaced with real OpenRouter /models call
const MODELS = [
    {
        id: 'openai/gpt-4o',
        name: 'GPT-4o',
        provider: 'OpenAI',
        contextLength: 128_000,
        pricing: { prompt: 5, completion: 15 }, // per 1M tokens in USD
        description: 'Most capable multimodal model from OpenAI.',
    },
    {
        id: 'anthropic/claude-3-5-sonnet',
        name: 'Claude 3.5 Sonnet',
        provider: 'Anthropic',
        contextLength: 200_000,
        pricing: { prompt: 3, completion: 15 },
        description: 'Best balance of speed and intelligence from Anthropic.',
    },
    {
        id: 'google/gemini-2.0-flash',
        name: 'Gemini 2.0 Flash',
        provider: 'Google',
        contextLength: 1_000_000,
        pricing: { prompt: 0.075, completion: 0.3 },
        description: 'Ultra-fast, long-context model from Google DeepMind.',
    },
    {
        id: 'meta-llama/llama-3.3-70b-instruct',
        name: 'Llama 3.3 70B Instruct',
        provider: 'Meta',
        contextLength: 128_000,
        pricing: { prompt: 0.59, completion: 0.79 },
        description: 'Latest open-source LLM from Meta.',
    },
];

/** GET /api/v1/models — list all available models */
modelsRouter.get('/', (_req, res) => {
    res.json({ data: MODELS, total: MODELS.length });
});

/** GET /api/v1/models/:id — get a specific model */
modelsRouter.get('/:id(*)', (req, res) => {
    const model = MODELS.find((m) => m.id === req.params['id']);
    if (!model) {
        res.status(404).json({ error: `Model "${req.params['id']}" not found` });
        return;
    }
    res.json({ data: model });
});
