import { GoogleGenAI } from "@google/genai";

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
    throw new Error("API_KEY is not set in environment variables.");
}

const ai = new GoogleGenAI({ apiKey: API_KEY });

export const summarizeAndTagContent = async (
  url: string
): Promise<{ summary: string; tags: string[] }> => {
  try {
    const prompt = `Please analyze the main content of the article at the following URL: ${url}.
    
    After analyzing, provide a response in a single, clean JSON object with two keys: "summary" and "tags".
    - "summary": A concise, one-paragraph summary of the article.
    - "tags": An array of up to 5 relevant string tags or keywords.
    
    Do not include any other text, explanations, or markdown formatting around the JSON object. Just the raw JSON.`;

    const response = await ai.models.generateContent({
      model: "gemini-flash-lite-latest",
      contents: [{ parts: [{ text: prompt }] }],
      config: {
        tools: [{googleSearch: {}}],
        temperature: 0.2,
      },
    });

    const text = response.text.trim();
    
    // The model can sometimes wrap the JSON in ```json ... ``` or respond with just the object.
    const jsonMatch = text.match(/```json\n([\s\S]*?)\n```|({[\s\S]*})/s);
    
    let jsonText: string;
    if (jsonMatch) {
        jsonText = jsonMatch[1] || jsonMatch[2];
    } else {
        jsonText = text;
    }

    try {
        const result = JSON.parse(jsonText);
        if (result && typeof result.summary === 'string' && Array.isArray(result.tags)) {
          return {
            summary: result.summary,
            tags: result.tags.filter((tag: any) => typeof tag === 'string'),
          };
        } else {
          throw new Error("Invalid JSON structure from API");
        }
    } catch (e) {
        console.error("Failed to parse JSON from response:", jsonText);
        throw new Error("The model did not return a valid JSON response.");
    }
    
  } catch (error) {
    console.error("Error calling Gemini API:", error);
    if (error instanceof Error && error.message.includes("API key not valid")) {
        throw new Error("The API key is invalid. Please check your configuration.");
    }
    throw new Error("Failed to process the URL. The content might not be accessible or suitable for summarization.");
  }
};