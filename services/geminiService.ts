import { GoogleGenAI, Type } from "@google/genai";
import { AnalysisRequest, AnalysisResult } from '../types';

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  // In a real app, you'd want to handle this more gracefully.
  // For this environment, we assume it's always available.
  console.warn("API_KEY environment variable not set.");
}

const ai = new GoogleGenAI({ apiKey: API_KEY! });

const generatePrompt = (request: AnalysisRequest): string => {
  const { center, radius, businessType, existingBusinesses, populationDensity } = request;

  const businessList = existingBusinesses.length > 0
    ? existingBusinesses.map(b => `- ${b.name} (${b.type}) at lat: ${b.location.lat.toFixed(4)}, lng: ${b.location.lng.toFixed(4)}`).join('\n')
    : 'None';

  const analysisTarget = businessType === 'all' ? 'all types of local services' : `new ${businessType} shops`;

  return `
    You are an expert urban planning and business development analyst. 
    Your task is to identify potential business opportunities in a given geographical area based on the data provided.

    Analysis Parameters:
    - Analysis Center Location: Latitude ${center.lat.toFixed(4)}, Longitude ${center.lng.toFixed(4)}
    - Analysis Radius: ${radius} km
    - Target Business Type: ${analysisTarget}
    - Average Population Density in Area: ${Math.round(populationDensity)} people/km²
    - Existing Businesses Within Radius:
    ${businessList}

    Task:
    Analyze the provided data to determine if there is a need for ${analysisTarget}.
    
    Consider these factors:
    1.  Population Density: High density supports more businesses. A business in a very low-density area (< 500 people/km²) is generally not viable unless it's a unique destination.
    2.  Service-to-Population Ratio: Evaluate if the number of existing businesses is sufficient for the population. For example, a barber might serve 1000-2000 people, while a small supermarket might serve 3000-5000 people.
    3.  Competition and Saturation: Are there too many businesses of the same type already? Is there a gap in the market?
    4.  Geographical Coverage: Are existing services clustered together, leaving other populated parts of the area underserved?
    5.  Business Scale: Propose a suitable scale for any new business (small, medium, large). A small shop is different from a large hypermarket.

    Based on your analysis, provide a summary and a list of concrete suggestions. If no new businesses are needed, explain why.
  `;
};

export const analyzeBusinessOpportunities = async (request: AnalysisRequest): Promise<AnalysisResult> => {
  try {
    const prompt = generatePrompt(request);

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            summary: {
              type: Type.STRING,
              description: 'A brief, human-readable summary of the analysis and key findings.',
            },
            suggestions: {
              type: Type.ARRAY,
              description: 'A list of suggested business opportunities. Can be empty if none are recommended.',
              items: {
                type: Type.OBJECT,
                properties: {
                  type: {
                    type: Type.STRING,
                    description: 'The type of business being suggested (e.g., barber, supermarket).',
                  },
                  reasoning: {
                    type: Type.STRING,
                    description: 'A detailed explanation for why this business is needed, citing the provided data.',
                  },
                  recommendedScale: {
                    type: Type.STRING,
                    description: 'The suggested scale of the business (small, medium, or large).',
                  },
                },
                required: ['type', 'reasoning', 'recommendedScale'],
              },
            },
          },
          required: ['summary', 'suggestions'],
        },
      },
    });

    const jsonText = response.text.trim();
    const result = JSON.parse(jsonText);
    
    // Basic validation to ensure the result matches the expected structure
    if (result && typeof result.summary === 'string' && Array.isArray(result.suggestions)) {
      return result as AnalysisResult;
    } else {
      throw new Error("Invalid JSON structure received from API.");
    }

  } catch (error) {
    console.error("Error calling Gemini API:", error);
    throw new Error("Failed to analyze business opportunities. The AI model could not be reached or returned an invalid response.");
  }
};
