
import { GoogleGenAI, Type } from '@google/genai';
import { CampaignIdea, Channel } from '../types';

const responseSchema = {
    type: Type.ARRAY,
    items: {
      type: Type.OBJECT,
      properties: {
        headline: {
          type: Type.STRING,
          description: "A catchy, short headline for the campaign message. For emails, this is the subject line.",
        },
        body: {
          type: Type.STRING,
          description: "The main content of the message, tailored to the channel and audience.",
        },
        cta: {
          type: Type.STRING,
          description: "A clear and concise call to action for the user.",
        },
      },
      required: ["headline", "body", "cta"],
    },
};


export const generateCampaignIdeas = async (
  channel: Channel,
  audience: string,
  goal: string
): Promise<CampaignIdea[]> => {
  const apiKey = process.env.API_KEY;
  if (!apiKey) {
    // This is the most likely cause of a "connection refused" type of error if the key is missing from the environment.
    throw new Error("Authentication error: API key is not available. Please ensure it is configured correctly.");
  }

  const ai = new GoogleGenAI({ apiKey });

  // A more flexible prompt. It asks for ideas without specifying a strict number, 
  // which is more robust when working with a JSON schema for an array.
  const prompt = `
    You are an expert marketer specializing in the Indian market.
    Your task is to generate distinct and creative campaign ideas based on the following criteria.
    The ideas must be professional and compliant with local regulations.

    - Communication Channel: "${channel}"
    - Target Audience: "${audience}"
    - Campaign Goal: "${goal}"

    Constraints:
    - For the "${Channel.SMS}" channel, the message body must be under 160 characters.
    - For the "${Channel.Email}" channel, the headline should be a compelling and professional email subject line.
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        responseMimeType: 'application/json',
        responseSchema: responseSchema,
        temperature: 0.8,
      }
    });

    const text = response.text.trim();
    const ideas = JSON.parse(text) as CampaignIdea[];
    
    if (!Array.isArray(ideas) || ideas.length === 0) {
      throw new Error("The AI returned an empty or invalid list of ideas.");
    }

    // Return up to 3 ideas to keep the UI consistent.
    return ideas.slice(0, 3);
  } catch (error) {
    console.error('Error generating campaign ideas:', error);

    if (error instanceof Error) {
      if (error.message.includes('overloaded')) {
        throw new Error('The AI service is currently busy. Please wait a moment and try again.');
      }
      if (error.message.includes('API key not valid')) {
        throw new Error("Authentication error: The provided API key is invalid.");
      }
      if (error instanceof SyntaxError) {
        throw new Error("The AI returned a response that could not be understood. Please try again.");
      }
      if (error.message.toLowerCase().includes('fetch')) {
        // "Refused to connect" often surfaces as a fetch error in the browser.
        throw new Error('Network error: Could not connect to the AI service. Please check your connection.');
      }
    }
    
    // Fallback for other errors from the Gemini API or other issues.
    throw new Error('Failed to generate campaign ideas due to an unexpected error.');
  }
};