import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { ROLES, computeResult, type Role, type Result } from "../lib/wudooh-data";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "وضوح — اعرف جاهزيتك للوظيفة" },
      { name: "description", content: "١٠ أسئلة سريعة وسيرتك الذاتية تعطيك مؤشر جاهزيتك لوظيفتك في التصميم." },
      { property: "og:title", content: "وضوح — اعرف جاهزيتك للوظيفة" },
      { property: "og:description", content: "١٠ أسئلة سريعة وسيرتك الذاتية تعطيك مؤشر جاهزيتك لوظيفتك في التصميم." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

type Step = "welcome" | "setup" | "quiz" | "analyzing" | "result";
const ar = (n: number) => n.toLocaleString("ar-SA");

async function extractPdfText(file: File): Promise<string> {
  try {
    const pdfjs = await import("pdfjs-dist");
    const worker = await import("pdfjs-dist/build/pdf.worker.min.mjs?url");
    pdfjs.GlobalWorkerOptions.workerSrc = worker.default;
    const doc = await pdfjs.getDocument({ data: await file.arrayBuffer() }).promise;
    let text = "";
    for (let i = 1; i <= doc.numPages; i++) {
      const page = await doc.getPage(i);
      const c = await page.getTextContent();
      text += c.items.map((it) => ("str" in it ? it.str : "")).join(" ") + " ";
    }
    return text;
  } catch {
    return "";
  }
}

function Logo() {
  return (
    <span className="font-display text-[32px] font-bold leading-none text-primary">
      و<span className="text-sky">ض</span>وح
    </span>
  );
}

function Stepper({ active }: { active: 1 | 2 | 3 }) {
  const items = ["١. بياناتك", "٢. التقييم", "٣. نتيجتك"];
  return (
    <div className="flex items-center justify-between rounded-xl bg-card px-4 py-2 text-[14px] leading-[22px] shadow-(--shadow-card)">
      {items.map((t, i) => (
        <div key={t} className="flex items-center gap-2">
          <span className={i + 1 < active ? "text-primary" : i + 1 === active ? "font-semibold text-foreground" : "text-muted-foreground"}>
            {i + 1 < active ? "✓ " : ""}{t}
          </span>
          {i < 2 && <span className="text-muted-foreground">←</span>}
        </div>
      ))}
    </div>
  );
}

function PrimaryButton(props: { children: React.ReactNode; disabled?: boolean; onClick: () => void }) {
  return (
    <button
      onClick={props.onClick}
      disabled={props.disabled}
      className="w-full rounded-xl bg-primary py-4 text-[16px] font-semibold text-primary-foreground shadow-(--shadow-button) transition disabled:cursor-not-allowed disabled:bg-mist disabled:text-muted-foreground disabled:shadow-none"
    >
      {props.children}
    </button>
  );
}

function Index() {
  const [step, setStep] = useState<Step>("welcome");
  const [role, setRole] = useState<Role | null>(null);
  const [file, setFile] = useState<File | null>(null);
  const [q, setQ] = useState(0);
  const [answers, setAnswers] = useState<number[]>([]);
  const [result, setResult] = useState<Result | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (step !== "analyzing" || !role || !file) return;
    let alive = true;
    const started = Date.now();
    void extractPdfText(file).then((text) => {
      const r = computeResult(role, answers, text);
      setTimeout(() => { if (alive) { setResult(r); setStep("result"); } }, Math.max(0, 2200 - (Date.now() - started)));
    });
    return () => { alive = false; };
  }, [step, role, file, answers]);

  const restart = () => { setStep("setup"); setRole(null); setFile(null); setQ(0); setAnswers([]); setResult(null); };

  return (
    <main dir="rtl" className="mx-auto flex min-h-screen max-w-md flex-col bg-background px-5 py-6 text-foreground">
      {step === "welcome" && (
        <div className="flex flex-1 flex-col">
          <Logo />
          <div className="flex flex-1 flex-col items-center justify-center text-center">
            <div className="flex size-28 items-center justify-center rounded-full bg-primary font-display text-[56px] font-bold text-primary-foreground ring-8 ring-mist">و</div>
            <p className="mt-6 text-[14px] font-semibold leading-[22px] text-primary">خطوتك الأولى نحو وظيفة أوضح</p>
            <h1 className="mt-2 font-display text-[32px] font-bold leading-[44px]">أهلاً فيك في وضوح</h1>
            <p className="mt-3 text-muted-foreground">اعرف جاهزيتك الحقيقية لوظيفتك في التصميم، وش المهارات اللي ناقصتك، قبل ما تقدّم.</p>
            <div className="mt-5 inline-flex items-center gap-2 rounded-full border bg-card px-4 py-1.5 text-[14px] leading-[22px]">
              <span className="flex size-4 items-center justify-center rounded-full bg-primary text-[10px] text-primary-foreground">✓</span>
              خطة واضحة • بدون كتابة • نتيجة فورية
            </div>
          </div>
          <PrimaryButton onClick={() => setStep("setup")}>ابدأ التقييم</PrimaryButton>
          <p className="mt-3 text-center text-[14px] leading-[22px] text-muted-foreground">يستغرق دقيقتين فقط • ١٠ أسئلة سريعة</p>
        </div>
      )}

      {step === "setup" && (
        <div className="flex flex-1 flex-col gap-5">
          <Logo />
          <Stepper active={1} />
          <div>
            <h2 className="font-display text-[22px] font-bold leading-[32px]">هدفك الوظيفي</h2>
            <p className="text-[14px] leading-[22px] text-muted-foreground">اختر مسمى واحد تبي تقدّم عليه</p>
          </div>
          <div className="grid grid-cols-2 gap-3" role="radiogroup">
            {ROLES.map((r) => {
              const on = role?.id === r.id;
              return (
                <button key={r.id} role="radio" aria-checked={on} onClick={() => setRole(r)}
                  className={`rounded-2xl border-2 bg-card p-4 text-start shadow-(--shadow-card) transition ${on ? "border-primary bg-mist" : "border-transparent"}`}>
                  <div dir="ltr" className="text-end font-semibold">{r.title}</div>
                  <div className="mt-1 text-[14px] leading-[22px] text-muted-foreground">{r.subtitle}</div>
                </button>
              );
            })}
          </div>
          <div>
            <h2 className="font-display text-[22px] font-bold leading-[32px]">رفع ملف السيرة</h2>
            <p className="text-[14px] leading-[22px] text-muted-foreground">ملف PDF فقط</p>
          </div>
          <input ref={inputRef} type="file" accept="application/pdf,.pdf" className="hidden" aria-label="رفع السيرة"
            onChange={(e) => { const f = e.target.files?.[0]; if (f && f.type === "application/pdf") setFile(f); }} />
          <button onClick={() => inputRef.current?.click()}
            className={`rounded-2xl border-2 border-dashed p-6 text-center transition ${file ? "border-primary bg-mist" : "border-sky bg-card"}`}>
            <div className="text-3xl">📄</div>
            <div className="mt-2 font-semibold">{file ? file.name : "اضغط لرفع سيرتك"}</div>
            <div className="text-[14px] leading-[22px] text-muted-foreground">{file ? "تم الرفع ✓ — اضغط للتغيير" : "PDF فقط"}</div>
          </button>
          <div className="mt-auto"><PrimaryButton disabled={!role || !file} onClick={() => { setQ(0); setAnswers([]); setStep("quiz"); }}>التالي ←</PrimaryButton></div>
        </div>
      )}

      {step === "quiz" && role && (() => {
        const question = role.questions[q]!;
        const total = role.questions.length;
        const last = q === total - 1;
        return (
          <div className="flex flex-1 flex-col gap-5">
            <Logo />
            <Stepper active={2} />
            <div>
              <div className="flex justify-between text-[14px] leading-[22px]">
                <span className="font-semibold">اختبار الجاهزية العملي</span>
                <span className="text-muted-foreground">{ar(q + 1)} من {ar(total)}</span>
              </div>
              <div className="mt-2 h-2 overflow-hidden rounded-full bg-mist">
                <div className="h-full rounded-full bg-primary transition-all" style={{ width: `${((q + 1) / total) * 100}%` }} />
              </div>
            </div>
            <div className="rounded-2xl bg-card p-5 shadow-(--shadow-card)">
              <p className="text-[14px] font-semibold leading-[22px] text-primary">السؤال {ar(q + 1)}</p>
              <h2 className="mt-1 font-display text-[22px] font-bold leading-[32px]">{question.text}</h2>
              <div className="mt-4 flex flex-col gap-3" role="radiogroup">
                {question.options.map((o, i) => {
                  const on = answers[q] === i;
                  return (
                    <button key={o} role="radio" aria-checked={on}
                      onClick={() => setAnswers((a) => { const n = [...a]; n[q] = i; return n; })}
                      className={`flex items-center gap-3 rounded-xl border-2 p-3 text-start transition ${on ? "border-primary bg-mist" : "border-border"}`}>
                      <span className={`size-5 shrink-0 rounded-full border-2 ${on ? "border-primary bg-primary" : "border-sky"}`} />
                      <span>{o}</span>
                    </button>
                  );
                })}
              </div>
            </div>
            <div className="mt-auto">
              <PrimaryButton disabled={answers[q] === undefined} onClick={() => (last ? setStep("analyzing") : setQ(q + 1))}>
                {last ? "اعرض نتيجتي" : "التالي ←"}
              </PrimaryButton>
            </div>
          </div>
        );
      })()}

      {step === "analyzing" && role && (
        <div className="flex flex-1 flex-col">
          <Logo />
          <div className="flex flex-1 flex-col items-center justify-center text-center">
            <div className="size-20 animate-spin rounded-full border-8 border-mist border-t-primary" />
            <h1 className="mt-8 font-display text-[32px] font-bold leading-[44px]">جاري تحليل جاهزيتك…</h1>
            <p className="mt-3 text-muted-foreground">نطابق سيرتك الذاتية وإجاباتك مع متطلبات سوق العمل السعودي لوظيفة <span dir="ltr" className="font-semibold text-foreground">{role.title}</span></p>
          </div>
        </div>
      )}

      {step === "result" && result && (
        <div className="flex flex-col gap-4">
          <div className="flex items-center justify-between">
            <Logo />
            <button onClick={restart} className="rounded-full bg-mist px-3 py-1 text-[14px] font-semibold text-primary">فحص وظيفة جديدة</button>
          </div>
          <Stepper active={3} />
          <div className="flex flex-col items-center rounded-2xl bg-card p-6 text-center shadow-(--shadow-card)">
            <div className="relative size-36">
              <svg viewBox="0 0 100 100" className="size-full -rotate-90">
                <circle cx="50" cy="50" r="42" fill="none" strokeWidth="9" className="stroke-mist" />
                <circle cx="50" cy="50" r="42" fill="none" strokeWidth="9" strokeLinecap="round" className="stroke-primary"
                  strokeDasharray={`${(result.overall / 100) * 263.9} 263.9`} />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="font-display text-[40px] font-bold leading-none text-primary">٪{ar(result.overall)}</span>
                <span className="mt-1 text-[12px] text-muted-foreground">نسبة الجاهزية</span>
              </div>
            </div>
            <span className="mt-4 rounded-full bg-mist px-3 py-0.5 text-[14px] font-semibold leading-[22px] text-primary">جاهزيتك: {result.level}</span>
            <h1 className="mt-3 font-display text-[32px] font-bold leading-[44px]">{result.title}</h1>
            <p className="mt-2 text-muted-foreground">{result.summary}</p>
          </div>
          <div className="rounded-2xl bg-card p-5 shadow-(--shadow-card)">
            <h2 className="font-display text-[22px] font-bold leading-[32px]">تفصيل مهاراتك</h2>
            <p className="text-[14px] leading-[22px] text-muted-foreground">مقارنة بمتطلبات وظيفة <span dir="ltr">{role?.title}</span></p>
            <div className="mt-4 flex flex-col gap-4">
              {result.skills.map((s) => (
                <div key={s.name}>
                  <div className="flex justify-between text-[14px] leading-[22px]"><span>{s.name}</span><span className="font-semibold">٪{ar(s.score)}</span></div>
                  <div className="mt-1 h-2 overflow-hidden rounded-full bg-mist">
                    <div className={`h-full rounded-full ${s.score >= 65 ? "bg-primary" : "bg-sky"}`} style={{ width: `${s.score}%` }} />
                  </div>
                </div>
              ))}
            </div>
          </div>
          <p className="text-center text-[14px] leading-[22px] text-muted-foreground">تحليل مبسّط بالقواعد من كلمات سيرتك وإجاباتك، هو مؤشر للتوجيه، مو حكم نهائي</p>
          <PrimaryButton onClick={restart}>فحص وظيفة جديدة</PrimaryButton>
        </div>
      )}
    </main>
  );
}
