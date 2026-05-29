import { defineConfig } from 'vite';
import { readFileSync } from 'fs';
import { resolve } from 'path';

function readGroqKeyFromAiJs() {
    try {
        const aiPath = resolve(process.cwd(), 'ai.js');
        const source = readFileSync(aiPath, 'utf8');
        const match = source.match(/GROQ_API_KEY\s*=\s*["']([^"']+)["']/);
        const key = match?.[1]?.trim();
        if (!key || key === 'your_groq_api_key_here') return '';
        return key;
    } catch {
        return '';
    }
}

function groqRecommendProxy() {
    return {
        name: 'groq-recommend-proxy',
        configureServer(server) {
            server.middlewares.use('/api/recommend', async (req, res) => {
                if (req.method === 'OPTIONS') {
                    res.statusCode = 204;
                    res.setHeader('Access-Control-Allow-Origin', '*');
                    res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
                    res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
                    res.end();
                    return;
                }

                if (req.method !== 'POST') {
                    res.statusCode = 405;
                    res.end(JSON.stringify({ error: { message: 'Method not allowed' } }));
                    return;
                }

                const apiKey = process.env.GROQ_API_KEY || readGroqKeyFromAiJs();
                if (!apiKey) {
                    res.statusCode = 500;
                    res.setHeader('Content-Type', 'application/json');
                    res.end(JSON.stringify({ error: { message: 'Missing GROQ_API_KEY in ai.js' } }));
                    return;
                }

                let body = '';
                req.on('data', (chunk) => { body += chunk; });
                req.on('end', async () => {
                    try {
                        const upstream = await fetch('https://api.groq.com/openai/v1/chat/completions', {
                            method: 'POST',
                            headers: {
                                'Content-Type': 'application/json',
                                Authorization: `Bearer ${apiKey}`
                            },
                            body
                        });
                        const text = await upstream.text();
                        res.statusCode = upstream.status;
                        res.setHeader('Content-Type', 'application/json');
                        res.setHeader('Access-Control-Allow-Origin', '*');
                        res.end(text);
                    } catch (error) {
                        res.statusCode = 502;
                        res.setHeader('Content-Type', 'application/json');
                        res.end(JSON.stringify({ error: { message: error.message || 'Proxy request failed' } }));
                    }
                });
            });
        }
    };
}

export default defineConfig({
    root: '.',
    plugins: [groqRecommendProxy()],
    build: {
        outDir: 'dist',
        emptyOutDir: true
    },
    server: {
        port: 3000,
        open: true
    }
});
