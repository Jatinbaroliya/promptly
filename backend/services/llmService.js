import { GoogleGenerativeAI } from "@google/generative-ai";

const getGenAI = () => {
  const apiKey = process.env.GEMINI_KEY;
  if (!apiKey) {
    throw new Error("GEMINI_KEY environment variable is not set");
  }
  return new GoogleGenerativeAI(apiKey);
};

export const generateScenarios = async (requirement) => {
  const genAI = getGenAI();
  const model = genAI.getGenerativeModel(
    { model: "gemini-2.0-flash-lite" },
    { apiVersion: "v1" }
  );

  const prompt = `
Convert this requirement into BDD Gherkin scenarios.
Generate at least one positive and one negative flow.

Requirement:
${requirement}
`;

  const result = await model.generateContent(prompt);
  return result.response.text();
};
