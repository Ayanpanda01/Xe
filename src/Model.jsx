import { GoogleGenerativeAI } from "@google/generative-ai";
import { useSelector } from "react-redux";



const genAI = new GoogleGenerativeAI("AIzaSyDFNXMYol2edCsgmUag7bocEL1-Oxovf2A");

const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });

export const generateContent = async (prompt) => {
  const result = await model.generateContent(prompt);
  return result.response.text(); // returns generated text
};