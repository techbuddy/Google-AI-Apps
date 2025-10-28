
import { GoogleGenAI, Type } from "@google/genai";
import { GeneratedPlanItem, QuizQuestion } from '../types';
import { marked } from 'marked';

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
    throw new Error("API_KEY environment variable not set.");
}

const ai = new GoogleGenAI({ apiKey: API_KEY });

export const generateTrainingPlan = async (role: string): Promise<GeneratedPlanItem[]> => {
    const response = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: `Generate a prioritized list of essential HSE (Health, Safety, Environment) training courses for a '${role}'. Provide a brief reason for each course's importance for this specific role.`,
        config: {
            responseMimeType: "application/json",
            responseSchema: {
                type: Type.ARRAY,
                items: {
                    type: Type.OBJECT,
                    properties: {
                        courseName: {
                            type: Type.STRING,
                            description: "The name of the recommended HSE course.",
                        },
                        reason: {
                            type: Type.STRING,
                            description: "A brief justification for why this course is important for the specified role.",
                        },
                    },
                    required: ["courseName", "reason"],
                },
            },
        },
    });

    try {
        const jsonText = response.text.trim();
        const plan = JSON.parse(jsonText);
        return plan;
    } catch (e) {
        console.error("Failed to parse Gemini response as JSON:", response.text);
        throw new Error("Received an invalid format from the AI. Please try again.");
    }
};

export const generateSafetyQuiz = async (topic: string): Promise<QuizQuestion[]> => {
     const response = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: `Create a multiple-choice safety quiz with 5 questions about '${topic}'. For each question, provide 4 options and indicate the correct answer.`,
        config: {
            responseMimeType: "application/json",
            responseSchema: {
                type: Type.ARRAY,
                items: {
                    type: Type.OBJECT,
                    properties: {
                        question: { type: Type.STRING },
                        options: { 
                            type: Type.ARRAY,
                            items: { type: Type.STRING }
                        },
                        answer: { type: Type.STRING },
                    },
                    required: ["question", "options", "answer"],
                },
            },
        },
    });
    
    try {
        const jsonText = response.text.trim();
        const quiz = JSON.parse(jsonText);
        // Validate that options array has 4 items
        if(quiz.some((q: QuizQuestion) => q.options.length !== 4)) {
            throw new Error("AI generated a question with an incorrect number of options.");
        }
        return quiz;
    } catch (e) {
        console.error("Failed to parse Gemini response as JSON:", response.text);
        throw new Error("Received an invalid format from the AI. Please try again.");
    }
};

export const summarizeIncidentReport = async (report: string): Promise<string> => {
    const response = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: `Please summarize the following incident report. Focus on the key events, immediate actions taken, and primary recommendations. Present the summary in clear, concise bullet points using Markdown formatting.
        
        Report:
        ---
        ${report}
        ---`,
        config: {
            temperature: 0.2,
        }
    });

    const summaryMarkdown = response.text;
    return marked(summaryMarkdown) as string;
};
