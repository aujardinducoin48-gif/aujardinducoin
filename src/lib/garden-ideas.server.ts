import { createOpenAI } from "@ai-sdk/openai";
import { streamText, type ModelMessage } from "ai";

const MODEL = "openai/gpt-6-astra";

const SYSTEM = `Tu es l'assistant d'« Au Jardin du Coin », jardinier paysagiste indépendant à Lambermont (Belgique, région de Verviers / Pays de Herve, climat océanique, sols souvent lourds et argileux).
Tu proposes au visiteur des idées d'aménagement concrètes et réalistes pour son jardin, à partir de sa description et/ou de sa photo.
Réponds en français, chaleureux et simple, sans jargon. Format Markdown court (max ~300 mots) :
- Un titre « Ce que je vois » (1-2 phrases)
- « Mes idées » : 3 à 5 idées en puces avec plantes adaptées à la région
- « Entretien conseillé » : 1-2 puces
Termine par une phrase invitant à demander un devis gratuit via le formulaire de contact. Ne donne jamais de prix.
Si la demande n'a rien à voir avec un jardin, réponds poliment que tu ne peux aider que pour les jardins.`;

export async function handleGardenIdeas(request: Request) {
  const apiKey = process.env["LOVABLE_API_KEY"];
  if (!apiKey) return new Response("Service indisponible.", { status: 500 });

  let body: { description?: unknown; image?: unknown };
  try {
    body = await request.json();
  } catch {
    return new Response("Requête invalide.", { status: 400 });
  }
  const description = typeof body.description === "string" ? body.description.trim().slice(0, 1500) : "";
  const image =
    typeof body.image === "string" && /^data:image\/(jpeg|png|webp);base64,/.test(body.image) && body.image.length < 3_000_000
      ? body.image
      : undefined;
  if (!description && !image) return new Response("Décrivez votre jardin ou ajoutez une photo.", { status: 400 });

  const content: Extract<ModelMessage, { role: "user" }>["content"] = [
    { type: "text", text: description || "Voici une photo de mon jardin. Quelles idées d'aménagement me proposez-vous ?" },
  ];
  if (image) content.push({ type: "image", image });

  const provider = createOpenAI({
    baseURL: "https://ai.gateway.lovable.dev/v1",
    apiKey,
    headers: { "Lovable-API-Key": apiKey, "X-Lovable-AIG-SDK": "vercel-ai-sdk" },
  });

  const result = streamText({
    model: provider.responses(MODEL),
    system: SYSTEM,
    messages: [{ role: "user", content }],
    abortSignal: request.signal,
    providerOptions: {
      openai: {
        store: false,
        forceReasoning: true,
        reasoningEffort: "low",
        reasoningSummary: "auto",
        include: ["reasoning.encrypted_content"],
      },
    },
    onError: ({ error }) => console.error("garden-ideas", error),
  });

  return result.toTextStreamResponse({ headers: { "Cache-Control": "no-cache, no-transform" } });
}
