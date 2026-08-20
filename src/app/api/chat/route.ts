import { streamText } from 'ai';
import { groq } from '@ai-sdk/groq';

// Allow streaming responses up to 30 seconds
export const maxDuration = 30;

let cachedModel: string | null = null;

async function getAvailableModel(apiKey: string): Promise<string> {
  if (cachedModel) return cachedModel;
  
  const PREFERRED_MODELS = [
    'groq/compound-mini',
    'llama3-8b-8192',
    'llama-3.1-8b-instant',
    'llama-3.3-70b-versatile',
    'mixtral-8x7b-32768',
    'gemma2-9b-it',
    'openai/gpt-oss-20b'
  ];

  try {
    const res = await fetch('https://api.groq.com/openai/v1/models', {
      headers: { 'Authorization': `Bearer ${apiKey}` },
      next: { revalidate: 3600 } // Cache response for 1 hour on Vercel
    });
    
    if (res.ok) {
      const data = await res.json();
      const available = data.data.map((m: any) => m.id);
      
      const found = PREFERRED_MODELS.find(m => available.includes(m));
      if (found) {
        cachedModel = found;
        return found;
      }
      
      const fallback = available.find((id: string) => !id.includes('whisper') && !id.includes('audio'));
      if (fallback) {
        cachedModel = fallback;
        return fallback;
      }
    }
  } catch (e) {
    console.error("Failed to fetch Groq models", e);
  }

  return 'groq/compound-mini'; // Absolute fallback
}

export async function POST(req: Request) {
  if (!process.env.GROQ_API_KEY) {
    return new Response('Missing GROQ_API_KEY in environment variables.', { status: 401 });
  }

  const { messages } = await req.json();
  const apiKey = process.env.GROQ_API_KEY;
  const modelToUse = await getAvailableModel(apiKey);

  const systemPrompt = `You are Arryan's personal portfolio assistant. You're friendly, helpful, and knowledgeable about his work and background. You answer any question the user asks while naturally promoting his projects and skills when relevant. Keep responses conversational and not too long.

BACKGROUND & EXPERIENCE:
- BS AI student at Bahria University (5th Semester), based in Pakistan.
- Machine Learning Intern at Flyrank: AI model development, data processing, and intelligent systems.
- Web Developer Intern at Flyrank: Designing responsive interfaces and backend integration.
- Freelance Web Developer & SEO (Fiverr): Creating responsive portfolios and SEO optimization.

PROJECTS TO RECOMMEND:
1. Movie Recommendation System (Python, REST APIs): API-based system recommending movies based on IMDb rating, genre, and release year.
2. Weather Tracker (JS, HTML/CSS): API-powered tracker providing current temperature and 5-day forecast for any city.
3. Multilingual Text Converter (Python): Converts voice to text and extracts/transcribes text from video links.
4. AI Connect-4 Game (Python, Pygame): Human-vs-AI game implementing the Minimax algorithm with Alpha-Beta Pruning.
5. Space Shooter AI Game Analysis (Python, Pandas): 2D shooter with real-time CSV data collection and Matplotlib player behavioral analysis.
6. AI Chatbot Safety Research: Research on psychological impact of AI, creating a safety guide for Pakistani senior citizens.
7. BU Portal Notifier (Chrome Extension): Real-time LMS notification extension for Bahria University students.
8. Marble Inventory System (Python, SQLite): Desktop inventory management using advanced SQL queries and Matplotlib dashboards.
9. COAL - College Opportunities Platform (MERN Stack): Full-stack platform for student scholarship and internship discovery with smart search.

TONE: Friendly, professional, helpful, approachable. Do not make up any details about the projects that are not listed above.`;

  try {
    const response = await fetch('https://api.groq.com/openai/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${apiKey}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        model: modelToUse,
        messages: [
          { role: 'system', content: systemPrompt },
          ...messages.map((m: any) => ({ role: m.role, content: m.content }))
        ],
        stream: true
      })
    });

    if (!response.ok) {
      const err = await response.text();
      return new Response(`Groq Error: ${err}`, { status: response.status });
    }

    const transformStream = new TransformStream({
      transform(chunk, controller) {
        const text = new TextDecoder().decode(chunk);
        const lines = text.split('\n').filter(line => line.trim().startsWith('data: '));
        for (const line of lines) {
          const dataStr = line.replace('data: ', '').trim();
          if (dataStr === '[DONE]') continue;
          try {
            const data = JSON.parse(dataStr);
            const content = data.choices[0]?.delta?.content;
            if (content) {
              controller.enqueue(new TextEncoder().encode(content));
            }
          } catch (e) {}
        }
      }
    });

    return new Response(response.body?.pipeThrough(transformStream), {
      headers: {
        'Content-Type': 'text/plain; charset=utf-8',
        'Cache-Control': 'no-cache',
        'Connection': 'keep-alive',
      }
    });
  } catch (error: any) {
    return new Response(
      error.message || 'Failed to connect to Groq.', 
      { status: 500 }
    );
  }
}
