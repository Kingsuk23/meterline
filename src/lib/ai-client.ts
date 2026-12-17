import { GoogleGenAI } from '@google/genai';

export const genai = new GoogleGenAI({
    apiKey: process.env.GOOGLE_GEMINI_API_KEY,
});
