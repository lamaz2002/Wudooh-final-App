import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

const Input = z.object({
  role: z.string().max(80),
  skills: z.array(z.object({
    name: z.string().max(80),
    score: z.number(),
    right: z.number(),
    total: z.number(),
    cvHits: z.number(),
    misses: z.array(z.object({ q: z.string().max(300), chose: z.string().max(200), correct: z.string().max(200) })).max(10),
  })).max(3),
});

export type GapSummary = { name: string; reason: string; steps: string[] };

export const summarizeGaps = createServerFn({ method: "POST" })
  .inputValidator((d) => Input.parse(d))
  .handler(async ({ data }): Promise<{ items: GapSummary[]; error?: string }> => {
    const { streamResponse } = await import("@lovable.dev/ai-gateway");
    const prompt = `المسمى الوظيفي: ${data.role}\nالمهارات الضعيفة وإجابات المستخدم:\n${JSON.stringify(data.skills)}`;
    try {
      const stream = await streamResponse({
        model: "openai/gpt-6-astra",
        instructions:
          "أنت مرشد مهني لخريجين سعوديين. لكل مهارة اكتب باللهجة السعودية البسيطة: reason جملة أو جملتين تشرح سبب الفجوة بناءً على الأسئلة اللي أخطأ فيها المستخدم (اذكر المفهوم اللي فاته) ووجود المهارة في سيرته (cvHits)، وsteps ثلاث خطوات مخصصة تبدأ بـ 'تعلّم:' ثم 'طبّق:' ثم 'أثبت:' مرتبطة بمتطلبات المسمى. بدون روابط أو أسماء مصادر. حافظ على اسم المهارة كما هو.",
        input: prompt,
        text: {
          format: {
            type: "json_schema",
            name: "gaps",
            strict: true,
            schema: {
              type: "object",
              additionalProperties: false,
              required: ["items"],
              properties: {
                items: {
                  type: "array",
                  items: {
                    type: "object",
                    additionalProperties: false,
                    required: ["name", "reason", "steps"],
                    properties: {
                      name: { type: "string" },
                      reason: { type: "string" },
                      steps: { type: "array", items: { type: "string" } },
                    },
                  },
                },
              },
            },
          },
        },
      });
      let out = "";
      for await (const ev of stream) {
        if (ev.type === "response.output_text.delta") out += ev.delta;
      }
      const parsed = JSON.parse(out) as { items: GapSummary[] };
      return { items: parsed.items.map((i) => ({ ...i, steps: i.steps.slice(0, 3) })) };
    } catch (e) {
      console.error("summarizeGaps failed", e);
      return { items: [], error: "unavailable" };
    }
  });
