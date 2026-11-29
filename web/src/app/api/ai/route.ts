import Anthropic from "@anthropic-ai/sdk";
import { zodOutputFormat } from "@anthropic-ai/sdk/helpers/zod";
import { z } from "zod";
import { NextResponse } from "next/server";
import { systemPrompt } from "@/lib/ai-context";
import { getPlants } from "@/lib/db";


const MODEL = "claude-opus-5-5";

// --- very small per-IP rate limit (replace with a shared store in production) ---
const hits = new Map<string, number[]>();
function limited(ip: string, max = 20, windowMs = 60_000) {
  const now = Date.now();
  const arr = (hits.get(ip) || []).filter((t) => now - t < windowMs);
  arr.push(now);
  hits.set(ip, arr);
  return arr.length > max;
}

const ChatBody = z.object({
  mode: z.literal("chat"),
  messages: z
    .array(z.object({ role: z.enum(["user", "assistant"]), content: z.string().min(1).max(2000) }))
    .min(1)
    .max(20),
});
const IdentifyBody = z.object({
  mode: z.literal("identify"),
  lang: z.enum(["th", "en"]),
  image: z.object({ mediaType: z.enum(["image/jpeg", "image/png", "image/webp"]), data: z.string().max(7_000_000) }),
});
const Body = z.discriminatedUnion("mode", [ChatBody, IdentifyBody]);

const IdSchema = z.object({
  isPlant: z.boolean(),
  candidates: z
    .array(
      z.object({
        scientificName: z.string(),
        cultivar: z.string().nullable(),
        commonNameTh: z.string(),
        commonNameEn: z.string(),
        confidence: z.number().describe("0 to 1"),
      }),
    )
    .max(3),
  careTip: z.string().describe("One short care tip in the requested language"),
  note: z.string().describe("Caveats in the requested language, e.g. why confidence is low"),
});

let client: Anthropic | null = null;
function getClient() {
  if (!client) client = new Anthropic();
  return client;
}

function notConfigured(e: unknown) {
  return e instanceof Anthropic.AuthenticationError || (e instanceof Error && /auth|api.?key|credential/i.test(e.message));
}

export async function POST(req: Request) {
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "local";
  if (limited(ip)) return NextResponse.json({ error: "rate_limited" }, { status: 429 });

  const parsed = Body.safeParse(await req.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ error: "bad_request" }, { status: 400 });
  const body = parsed.data;

  try {
    const anthropic = getClient();

    if (body.mode === "chat") {
      const res = await anthropic.beta.messages.create({
        model: MODEL,
        max_tokens: 4000,
        betas: ["server-side-fallback-2026-07-01"],
        fallbacks: "default",
        output_config: { effort: "low" },
        system: [{ type: "text", text: systemPrompt(), cache_control: { type: "ephemeral" } }],
        messages: body.messages,
      });
      if (res.stop_reason === "refusal") return NextResponse.json({ reply: null, error: "refused" });
      const reply = res.content.flatMap((b) => (b.type === "text" ? [b.text] : [])).join("\n").trim();
      return NextResponse.json({ reply });
    }

    // identify
    const res = await anthropic.messages.parse({
      model: MODEL,
      max_tokens: 4000,
      output_config: { effort: "medium", format: zodOutputFormat(IdSchema) },
      system:
        "You identify plants from photos for a Thai plant market. Give up to 3 candidate species with honest confidence (0-1). Use accepted scientific names (current taxonomy) and exact cultivar names when visible. If it is not a plant, set isPlant=false. Never claim certainty you don't have.",
      messages: [
        {
          role: "user",
          content: [
            { type: "image", source: { type: "base64", media_type: body.image.mediaType, data: body.image.data } },
            { type: "text", text: `Identify this plant. Write careTip and note in ${body.lang === "th" ? "Thai" : "English"}.` },
          ],
        },
      ],
    });
    if (res.stop_reason === "refusal" || !res.parsed_output) return NextResponse.json({ error: "refused" });
    const out = res.parsed_output;

    // Match candidates against the verified catalog (genus+species prefix match)
    const plants = getPlants();
    const key = (s: string) => s.toLowerCase().split(/\s+/).slice(0, 2).join(" ");
    const candidates = out.candidates.map((c) => ({
      ...c,
      matches: plants.filter((p) => p.scientificName && key(p.scientificName) === key(c.scientificName)).map((p) => ({ slug: p.slug, name: p.name, price: p.price, demo: !!p.demo })),
    }));
    return NextResponse.json({ ...out, candidates });
  } catch (e) {
    if (notConfigured(e)) return NextResponse.json({ error: "not_configured" }, { status: 503 });
    if (e instanceof Anthropic.RateLimitError) return NextResponse.json({ error: "rate_limited" }, { status: 429 });
    if (e instanceof Anthropic.APIError) {
      console.error("[ai] API error", e.status, e.message);
      return NextResponse.json({ error: "upstream" }, { status: 502 });
    }
    console.error("[ai]", e);
    return NextResponse.json({ error: "server" }, { status: 500 });
  }
}
