import { NextResponse } from "next/server";
import { GoogleGenerativeAI } from "@google/generative-ai";

const genAI = new GoogleGenerativeAI(
  process.env.GEMINI_API_KEY || ""
);

export async function POST(request: Request) {
  try {
    const { resume, jobDescription } = await request.json();

    if (!resume || !jobDescription) {
      return NextResponse.json(
        { error: "Resume and job description are required." },
        { status: 400 }
      );
    }

    if (!process.env.GEMINI_API_KEY) {
      return NextResponse.json(
        { error: "Gemini API key is not configured." },
        { status: 500 }
      );
    }

    const model = genAI.getGenerativeModel({
  model: "gemini-3.6-flash",
});
   

    const prompt = `
You are an expert ATS resume analyzer and career coach.

Analyze the candidate's resume against the provided job description.

RESUME:
${resume}

JOB DESCRIPTION:
${jobDescription}

Return ONLY valid JSON using exactly this structure:

{
  "atsScore": 0,
  "matchScore": 0,
  "summary": "short overall assessment",
  "strengths": [
    "strength 1",
    "strength 2",
    "strength 3"
  ],
  "missingSkills": [
    "skill 1",
    "skill 2"
  ],
  "keywords": [
    "keyword 1",
    "keyword 2",
    "keyword 3"
  ],
  "improvements": [
    "improvement 1",
    "improvement 2",
    "improvement 3"
  ]
}

Rules:
- atsScore must be between 0 and 100.
- matchScore must be between 0 and 100.
- Be realistic and specific.
- Do not invent experience that is not present in the resume.
- Compare the resume directly with the job description.
`;

    const result = await model.generateContent(prompt);
    const response = result.response;
    const text = response.text();

    const cleanedText = text
      .replace(/```json/g, "")
      .replace(/```/g, "")
      .trim();

    const analysis = JSON.parse(cleanedText);

    return NextResponse.json(analysis);
  } catch (error) {
    console.error("Resume analysis error:", error);

    return NextResponse.json(
      {
        error: "Failed to analyze resume. Please try again.",
      },
      { status: 500 }
    );
  }
}