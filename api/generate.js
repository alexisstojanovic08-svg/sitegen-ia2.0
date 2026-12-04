
export default async function handler(req, res) {
  // Autoriser uniquement les requêtes POST
  if (req.method !== "POST") {
    return res.status(405).json({
      error: "Méthode non autorisée"
    });
  }

  try {
    const { prompt } = req.body || {};

    if (!prompt || typeof prompt !== "string") {
      return res.status(400).json({
        error: "Décris le site que tu souhaites créer."
      });
    }

    if (prompt.length > 10000) {
      return res.status(400).json({
        error: "La demande est trop longue."
      });
    }

    const response = await fetch(
      "https://api.groq.com/openai/v1/chat/completions",
      {
        method: "POST",
        headers: {
          "Authorization": `Bearer ${process.env.GROQ_API_KEY}`,
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          model: "llama-3.3-70b-versatile",
          messages: [
            {
              role: "system",
              content: `Tu es un expert en création de sites web.
Génère un site complet en HTML et CSS.
Retourne uniquement le code HTML complet, sans Markdown.
Le CSS doit être intégré dans une balise style.
Le JavaScript nécessaire doit être intégré dans une balise script.
Le résultat doit être responsive et professionnel.
N'inclus aucun script externe inutile.`
            },
            {
              role: "user",
              content: prompt
            }
          ],
          temperature: 0.7,
          max_tokens: 8000
        })
      }
    );

    const data = await response.json();

    if (!response.ok) {
      console.error("Erreur Groq:", data);
      return res.status(502).json({
        error: "Le service IA a rencontré un problème."
      });
    }

    const html = data.choices?.[0]?.message?.content;

    if (!html) {
      return res.status(502).json({
        error: "L'IA n'a pas généré de site."
      });
    }

    return res.status(200).json({ html });

  } catch (error) {
    console.error("Erreur serveur:", error);

    return res.status(500).json({
      error: "Erreur interne du serveur."
    });
  }
}
