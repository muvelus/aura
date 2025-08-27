import { GoogleGenAI } from "@google/genai";
import { Mention, Project, EntityType } from '../types';

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  console.error("API_KEY is not set. Please set the API_KEY environment variable.");
}

const ai = new GoogleGenAI({ apiKey: API_KEY! });

const generateContent = async (prompt: string): Promise<string> => {
    if (!API_KEY) {
        return "API Key not configured. Cannot generate content.";
    }
    try {
        const response = await ai.models.generateContent({
            model: "gemini-2.5-flash",
            contents: prompt,
            config: {
                temperature: 0.7,
                topP: 1,
                topK: 1,
                maxOutputTokens: 300,
                thinkingConfig: { thinkingBudget: 150 }
            }
        });
        return response.text.trim();
    } catch (error) {
        console.error("Error fetching content from Gemini API:", error);
        return "Sorry, an error occurred while generating the content.";
    }
};

export const suggestReply = async (mention: Mention): Promise<string> => {
  const sentimentText = mention.sentiment.toString().toLowerCase();
  
  const prompt = `
    You are a professional PR agent for a high-profile celebrity or film production house. 
    Your task is to draft a brand-safe, professional, and contextually appropriate response to an online mention.

    Mention Details:
    - Source: ${mention.source}
    - Author: ${mention.author}
    - Sentiment: ${sentimentText}
    - Original Mention: "${mention.content}"

    Instructions:
    1. If the sentiment is positive, draft a gracious and appreciative reply.
    2. If the sentiment is negative, draft a calm, empathetic, and de-escalating reply. Acknowledge the user's feelings without admitting fault.
    3. If the sentiment is neutral, provide a brief, informative, and friendly reply.
    4. Keep the tone consistent with a major brand's public image.
    5. The response should be concise and ready to be posted. Do not include your own commentary, just the reply itself.
    `;
    return generateContent(prompt);
};

export const generateAIAnalysis = async (type: string, project: Project, optionalQuery?: string): Promise<string> => {
    let prompt = `As an expert media analyst, provide a prediction for the following query. Present the key insight first as a headline, followed by a 2-3 sentence explanation.`;

    if (project.type === EntityType.MOVIE) {
        switch (type) {
            case 'Box Office':
                prompt += `\n\nQuery: Predict the global box office collection for a movie titled "${project.name}", starring ${project.actors} and directed by ${project.director}.`;
                break;
            case 'Trending Genre':
                prompt += `\n\nQuery: What are the currently trending film genres that audiences are most receptive to?`;
                break;
            case 'Hit Genre Prediction':
                 prompt += `\n\nQuery: Based on the movie title "${project.name}" and tags like "${project.tags}", predict the potential success of its genre.`;
                break;
             case 'Best Genre on Date':
                prompt += `\n\nQuery: What genres have historically performed best when released on today's date?`;
                break;
            case 'Top Box Office on Date':
                 prompt += `\n\nQuery: What are the top 3 highest-grossing movies ever released on today's date?`;
                break;
        }
    } else { // Celebrity
        switch (type) {
            case 'Brand Engagement':
                prompt += `\n\nQuery: Predict the reputational impact (positive, negative, or neutral) for the celebrity "${project.name}" if they were to engage with the brand "${optionalQuery}". Consider brand values and audience alignment.`;
                break;
        }
    }
    
    return generateContent(prompt);
};

export const generateCrisisResponse = async(type: 'reply' | 'plan', details: string): Promise<string> => {
    let prompt = '';
    if (type === 'reply') {
        prompt = `You are a crisis management expert. A critical social media post has been made about your client. Draft an immediate, calming, and professional public response. The response should not admit fault but should acknowledge the situation and guide the conversation to a private channel. Do not add commentary, only provide the reply text.\n\nProblematic Post: "${details}"`
    } else { // plan
        prompt = `You are a crisis management expert. Your client is facing a PR crisis. Provide a concise, actionable, step-by-step plan to mitigate the damage. The plan should include initial public response, internal communication points, and next steps for resolution.\n\nCrisis Situation: "${details}"`;
    }
    return generateContent(prompt);
}
