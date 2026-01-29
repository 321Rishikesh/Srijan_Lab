import { GoogleGenerativeAI } from "@google/generative-ai";
import { NextRequest } from "next/server";
import { chatStore } from "@/lib/chat-store";
import { AI_CONFIG } from "@/lib/ai-config";

// Configure generation parameters
const generationConfig = {
  maxOutputTokens: AI_CONFIG.maxOutputTokens,
  temperature: 0.7,
  topP: 0.8
} as const;

// Initialize the Gemini AI model
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || "");
const model = genAI.getGenerativeModel({
  model: "gemini-2.0-flash",
  generationConfig
});

export async function POST(req: NextRequest) {
  try {
    const { message, sessionId } = await req.json();
    
    // Get chat history
    const history = chatStore.getMessages(sessionId);
    
    // Create chat history
    const chat = model.startChat();
    
    // Send system prompt first
    await chat.sendMessage(AI_CONFIG.systemPrompt);
    
    // Send chat history
    for (const msg of history) {
      await chat.sendMessage(msg.parts[0]);
    }
    
    // Send current message and get response
    const result = await chat.sendMessage(message);

    const text = result.response.text();

    // Validate response isn't empty
    if (!text.trim()) {
      throw new Error("Empty response received from AI");
    }

    // Add AI response to history
    chatStore.addMessage(sessionId, "model", text);

    return new Response(JSON.stringify({ 
      message: text,
      history: chatStore.getMessages(sessionId)
    }), {
      headers: { "Content-Type": "application/json" },
      status: 200,
    });
  } catch (error) {
    console.error("Chat API Error:", error);
    return new Response(
      JSON.stringify({ 
        error: error instanceof Error ? error.message : "Internal server error" 
      }),
      {
        headers: { "Content-Type": "application/json" },
        status: 500,
      }
    );
  }
}
