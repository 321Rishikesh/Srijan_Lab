import { GoogleGenerativeAI } from "@google/generative-ai";
import { NextRequest, NextResponse } from "next/server";
import { currentUser } from "@clerk/nextjs/server";

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || "");
const model = genAI.getGenerativeModel({ model: "gemini-2.0-flash" });

const COOKIE_NAME = 'ai_diagram_usage';
const MAX_USAGE = 5;
const EXPIRY_HOURS = 24;

export async function POST(req: NextRequest) {
  try {
    const user = await currentUser();
    if (!user) {
      return new Response("Unauthorized", { status: 401 });
    }

    const { prompt } = await req.json();

    // Get current usage from request cookies
    const cookieValue = req.cookies.get(COOKIE_NAME)?.value;
    let usage = { count: 0, timestamp: Date.now() };

    if (cookieValue) {
      try {
        usage = JSON.parse(cookieValue);
        // Reset if 24 hours have passed
        if (Date.now() - usage.timestamp > EXPIRY_HOURS * 60 * 60 * 1000) {
          usage = { count: 0, timestamp: Date.now() };
        }
      } catch (e) {
        // Invalid cookie, use default values
        console.error('Invalid usage cookie:', e);
      }
    }

    if (usage.count >= MAX_USAGE) {
      return new Response(
        JSON.stringify({ error: "You have reached your AI diagram generation limit" }),
        { status: 429 }
      );
    }

    // Generate diagram code using AI
    const result = await model.generateContent(`
      Convert the following description into a Mermaid diagram code.
      Make sure to use the most appropriate diagram type (flowchart, sequence, class, etc.)
      and create a clear, well-structured diagram.
      Only return the Mermaid code without any explanation.
      Do not include \`\`\`mermaid at the start or \`\`\` at the end.

      Description: ${prompt}
    `);
    const aiResponse = await result.response;
    const text = aiResponse.text();
    
    // Remove any markdown code block syntax and keep only the Mermaid code
    const mermaidCode = text.replace(/```mermaid\n?|\n?```/g, '').trim();

    // Update usage count
    usage.count++;
    
    // Create response with updated cookie
    const response = NextResponse.json({
      code: mermaidCode,
      remainingUses: MAX_USAGE - usage.count
    });

    // Set cookie in response
    response.cookies.set(COOKIE_NAME, JSON.stringify(usage), {
      expires: new Date(Date.now() + EXPIRY_HOURS * 60 * 60 * 1000),
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'strict'
    });

    return response;
  } catch (error) {
    console.error("AI Diagram generation error:", error);
    return new Response(
      JSON.stringify({ error: "Failed to generate diagram" }),
      { status: 500 }
    );
  }
}
