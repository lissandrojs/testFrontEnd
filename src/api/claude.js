// src/api/claude.js
// Chamada à API do Claude — isolada dos componentes.

const MODEL   = "claude-sonnet-4-20250514";
const API_URL = "https://api.anthropic.com/v1/messages";

/**
 * Gera resumo + 3 sugestões de resposta em JSON para um item de mensagem.
 * @param {{ name: string, subject: string }} item
 * @param {'pt-BR'|'en' | 'pt'} lang
 */
export async function generateSmartReplies(item, lang) {
  const isEn = lang === "en";
  const prompt = isEn
    ? `You received a message from "${item.name}" with subject: "${item.subject}".
Reply ONLY with valid JSON (no markdown, no explanation):
{"summary":"1-2 sentence context summary","formal":"formal professional reply in 1-2 sentences","casual":"friendly casual reply in 1-2 sentences","brief":"ultra-short reply max 10 words"}`
    : `Você recebeu uma mensagem de "${item.name}" com assunto: "${item.subject}".
Responda APENAS com JSON válido (sem markdown, sem explicações):
{"resumo":"frase curta de 1-2 linhas resumindo o contexto","formal":"resposta formal e profissional em 1-2 frases","casual":"resposta casual e amigável em 1-2 frases","breve":"resposta ultra-curta em no máximo 10 palavras"}`;

  const res = await fetch(API_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      model: MODEL,
      max_tokens: 600,
      messages: [{ role: "user", content: prompt }],
    }),
  });

  if (!res.ok) throw new Error(`Claude API ${res.status}`);
  const data = await res.json();
  const raw  = data.content?.[0]?.text ?? "{}";

  try {
    return JSON.parse(raw.replace(/```json|```/g, "").trim());
  } catch {
    return isEn
      ? { summary: `Message from ${item.name} about "${item.subject}".`, formal: `Thank you, ${item.name}. I'll get back to you shortly.`, casual: `Got it, thanks!`, brief: `Received, thank you!` }
      : { resumo: `Mensagem de ${item.name} sobre "${item.subject}".`, formal: `Obrigado pelo contato, ${item.name}. Retornarei em breve.`, casual: `Oi ${item.name}! Recebi sim, obrigado!`, breve: `Recebido, obrigado!` };
  }
}
