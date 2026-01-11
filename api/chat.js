import { GoogleGenerativeAI } from "@google/generative-ai";

export default async function handler(req, res) {
  // Sécurité : n'autoriser que les requêtes POST
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Méthode non autorisée' });
  }

  // Utilisation de la clé API stockée dans Vercel
  const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

  // Utilise "gemini-1.5-flash" (le nom officiel pour l'API)
  const model = genAI.getGenerativeModel({ model: "gemini-3-flash-preview" });

  try {
    const { prompt } = req.body;
    const result = await model.generateContent(prompt);
    const response = await result.response;
    const text = response.text();

    res.status(200).json({ text: text });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Erreur lors de la génération" });
  }
}
