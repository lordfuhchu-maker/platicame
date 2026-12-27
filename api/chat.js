// OPTIONAL. Only for moving Platícame to Vercel later, so the API key lives on the server
// instead of on each device. GitHub Pages ignores this folder.
// On Vercel: add ANTHROPIC_API_KEY as an environment variable, set SERVER_AI = '/api/chat'
// near the top of the script in index.html, and turn on Vercel's password or login protection
// so strangers can't spend your API credit.
import Anthropic from '@anthropic-ai/sdk';

const ALLOWED_MODELS = ['claude-opus-5-5', 'claude-sonnet-5-5', 'claude-haiku-5-5'];

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'POST only' });
  const { system, user, schema, maxTokens, model } = req.body || {};
  if (typeof system !== 'string' || typeof user !== 'string' || system.length > 8000 || user.length > 20000) {
    return res.status(400).json({ error: 'Bad request' });
  }
  const client = new Anthropic(); // reads ANTHROPIC_API_KEY
  const params = {
    model: ALLOWED_MODELS.includes(model) ? model : 'claude-opus-5-5',
    max_tokens: Math.min(Number(maxTokens) || 2000, 4000),
    system,
    messages: [{ role: 'user', content: user }],
    output_config: { effort: 'low', ...(schema ? { format: { type: 'json_schema', schema } } : {}) },
  };
  try {
    let msg;
    try {
      msg = await client.beta.messages.create({ ...params, betas: ['server-side-fallback-2026-07-01'], fallbacks: 'default' });
    } catch (e) {
      if (e.status === 400) msg = await client.messages.create(params); else throw e;
    }
    if (msg.stop_reason === 'refusal') return res.status(422).json({ error: 'refusal' });
    const text = msg.content.filter(b => b.type === 'text').map(b => b.text).join('');
    return res.status(200).json(JSON.parse(text));
  } catch (e) {
    return res.status(e.status || 500).json({ error: 'Claude API error' });
  }
}
