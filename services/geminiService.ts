import { GoogleGenAI, Type } from "@google/genai";
import { ContentItem, ContentType, Platform, ProcessingStatus, OutputFormat } from "../types";

const getAiClient = () => {
    return new GoogleGenAI({ apiKey: process.env.API_KEY });
};

/**
 * Universal Analysis: Handles Text, Image, Audio, Video to extract Knowledge.
 */
export const analyzeContent = async (
    content: string, 
    mimeType: string, 
    inputType: 'text' | 'file'
): Promise<Partial<ContentItem>> => {
    try {
        const ai = getAiClient();
        // Use Pro for deep reasoning and multimodal analysis
        const model = "gemini-2.5-pro"; 

        const prompt = `
            Analyze this content for a "Knowledge Cloud".
            1. Title: Concise and descriptive.
            2. Summary: High-level 2-3 sentences.
            3. Topics: Broad categories (e.g., 'React', 'Productivity', 'AI').
            4. Tags: Specific keywords.
            5. Difficulty: Beginner, Intermediate, Advanced.
            6. Action Items: Extract 2-3 to-do's if applicable.
            7. Connections: Suggest concepts this might link to (e.g., if it's about React, it links to JavaScript).
        `;

        let contents;
        if (inputType === 'file') {
            contents = {
                parts: [
                    { inlineData: { mimeType: mimeType, data: content } },
                    { text: prompt }
                ]
            };
        } else {
            // For URLs/Text, we might need to use Search Grounding if it's just a URL,
            // but for this snippet we assume 'content' is the raw text or we ask Gemini to browse if it's a URL
            // *Simulating URL fetch via Gemini 2.5 Flash Search if it looks like a URL*
            if (content.startsWith('http')) {
                 return await analyzeUrl(content);
            }
            contents = { parts: [{ text: `Content: ${content}\n\n${prompt}` }] };
        }

        const response = await ai.models.generateContent({
            model: model,
            contents: contents,
            config: {
                responseMimeType: "application/json",
                responseSchema: {
                    type: Type.OBJECT,
                    properties: {
                        title: { type: Type.STRING },
                        summary: { type: Type.STRING },
                        topics: { type: Type.ARRAY, items: { type: Type.STRING } },
                        tags: { type: Type.ARRAY, items: { type: Type.STRING } },
                        difficulty: { type: Type.STRING, enum: ['Beginner', 'Intermediate', 'Advanced'] },
                        actionItems: { type: Type.ARRAY, items: { type: Type.STRING } },
                    }
                }
            }
        });

        if (!response.text) throw new Error("No response from Gemini");
        const data = JSON.parse(response.text);

        return {
            title: data.title,
            summary: data.summary,
            topics: data.topics,
            tags: data.tags,
            difficulty: data.difficulty,
            actionItems: data.actionItems.map((text: string, i: number) => ({ id: `ai-${Date.now()}-${i}`, text, completed: false })),
            status: ProcessingStatus.COMPLETED
        };

    } catch (error) {
        console.error("Analysis Error:", error);
        throw error;
    }
};

const analyzeUrl = async (url: string): Promise<Partial<ContentItem>> => {
    const ai = getAiClient();
    const response = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: `Analyze this webpage for a knowledge base: ${url}. Return JSON with title, summary, topics(array), tags(array), difficulty, actionItems(array).`,
        config: {
            tools: [{ googleSearch: {} }],
            responseMimeType: "application/json" 
        }
    });
    
    // Note: When using Search, responseMimeType might be ignored by some models depending on implementation, 
    // but 2.5 Flash often handles it. If not, we parse the text manually. 
    // For safety in this demo, assuming JSON return or fallback.
    const text = response.text || "{}";
    let data;
    try {
        data = JSON.parse(text);
    } catch {
        // Fallback if search grounding returns plain text
        data = { title: "Web Resource", summary: text.slice(0, 100), topics: ["Web"], tags: [], actionItems: [] };
    }

    return {
        ...data,
        status: ProcessingStatus.COMPLETED,
        url: url
    };
};


/**
 * Synthesizes multiple content items into a new format.
 */
export const synthesizeContent = async (items: ContentItem[], format: OutputFormat): Promise<string> => {
    try {
        const ai = getAiClient();
        const model = "gemini-2.5-pro";
        
        const context = items.map(item => `
            Title: ${item.title}
            Summary: ${item.summary}
            Key Points: ${item.tags.join(', ')}
        `).join('\n---\n');

        let prompt = "";
        switch (format) {
            case OutputFormat.STUDY_GUIDE:
                prompt = "Create a structured study guide with Learning Objectives, Core Concepts, and Quiz Questions.";
                break;
            case OutputFormat.PODCAST_SCRIPT:
                prompt = "Write a conversational podcast script between two hosts (Alex and Sam) discussing these topics. Make it engaging.";
                break;
            case OutputFormat.SUMMARY_VIDEO:
                prompt = "Create a 60-second video script for TikTok/Reels summarizing these insights. Include visual cues in brackets [Visual].";
                break;
            case OutputFormat.FLASHCARDS:
                prompt = "Generate a list of 10 Flashcards (Front/Back) based on this content.";
                break;
        }

        const response = await ai.models.generateContent({
            model: model,
            contents: `
                Context:
                ${context}

                Task:
                ${prompt}
            `
        });

        return response.text || "Synthesis failed.";
    } catch (error) {
        console.error("Synthesis Error:", error);
        throw error;
    }
};
