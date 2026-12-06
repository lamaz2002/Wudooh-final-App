import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useMemo, useRef, useState } from "react";
import { useServerFn } from "@tanstack/react-start";
import { summarizeGaps, type GapSummary } from "../lib/gap-summary.functions";
import { ROLES, computeResult, buildGapPlan, type Role, type Result, type PlanItem } from "../lib/wudooh-data";
import logoAsset from "../assets/wudooh_logo_clear.svg.asset.json";
import iconAsset from "../assets/wudooh_icon.svg.asset.json";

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

type Step = "welcome" | "setup" | "quiz" | "analyzing" | "result" | "plan";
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
    <img src={logoAsset.url} alt="وضوح" width={100} height={48} className="h-12 w-auto self-start" />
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
            <img src={iconAsset.url} alt="" width={112} height={112} className="size-28 rounded-full ring-8 ring-mist" />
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
          <PrimaryButton onClick={() => setStep("plan")}>شوف خطة سد الفجوات</PrimaryButton>
          <button onClick={restart} className="w-full rounded-xl border-2 border-primary py-4 text-[16px] font-semibold text-primary">فحص وظيفة جديدة</button>
        </div>
      )}

      {step === "plan" && result && role && <PlanScreen role={role} result={result} answers={answers} onRestart={restart} />}
    </main>
  );
}

const PRIORITY = {
  top: { label: "الأولوية القصوى", cls: "bg-red-100 text-red-700" },
  next: { label: "الأولوية التالية", cls: "bg-mist text-primary" },
} as const;

function PlanDetails({ item }: { item: PlanItem }) {
  return (
    <div className="flex flex-col gap-4 text-[14px] leading-[22px]">
      <div>
        <h4 className="font-semibold text-foreground">سبب الفجوة</h4>
        <p className="mt-1 text-muted-foreground">{item.reason}</p>
      </div>
      <div>
        <h4 className="font-semibold text-foreground">خطوات التطوير</h4>
        <ol className="mt-2 flex flex-col gap-2">
          {item.steps.map((st, i) => (
            <li key={st} className="flex gap-2">
              <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-primary text-[12px] text-primary-foreground">{ar(i + 1)}</span>
              <span>{st}</span>
            </li>
          ))}
        </ol>
      </div>
      <div>
        <h4 className="font-semibold text-foreground">مصادر التطوير</h4>
        <div className="mt-2 flex flex-wrap gap-2">
          {item.resources.map((r) => <a key={r.url} href={r.url} target="_blank" rel="noopener noreferrer" className="rounded-full bg-mist px-3 py-0.5 text-primary underline-offset-2 hover:underline">{r.name}</a>)}
        </div>
      </div>
    </div>
  );
}

async function exportPlanPdf(el: HTMLElement, filename: string) {
  const [{ default: html2canvas }, { jsPDF }] = await Promise.all([import("html2canvas-pro"), import("jspdf")]);
  const canvas = await html2canvas(el, { scale: 2, backgroundColor: "#F4F2ED", useCORS: true });
  const pdf = new jsPDF({ unit: "mm", format: "a4" });
  const pw = 210, ph = 297;
  const ratio = canvas.width / el.offsetWidth; // canvas px per css px
  const pagePx = Math.floor((ph / pw) * canvas.width);
  const margin = Math.round(40 * ratio);
  // Block boundaries (css px -> canvas px) so cards never split across pages
  const blocks = Array.from(el.children as HTMLCollectionOf<HTMLElement>).map((c) => ({
    top: Math.round(c.offsetTop * ratio), bottom: Math.round((c.offsetTop + c.offsetHeight) * ratio),
  }));
  const pages: [number, number][] = [];
  let start = 0;
  while (start < canvas.height) {
    let end = start + pagePx - (start > 0 ? margin : 0);
    if (end >= canvas.height) { pages.push([start, canvas.height]); break; }
    const cut = blocks.find((b) => b.top < end && b.bottom > end && b.top > start);
    if (cut) end = cut.top;
    pages.push([start, end]);
    start = cut ? cut.top : end;
  }
  pages.forEach(([a, b], i) => {
    const slice = document.createElement("canvas");
    slice.width = canvas.width; slice.height = pagePx;
    const ctx = slice.getContext("2d")!;
    ctx.fillStyle = "#F4F2ED"; ctx.fillRect(0, 0, slice.width, slice.height);
    const offset = i > 0 ? margin : 0;
    ctx.drawImage(canvas, 0, a, canvas.width, b - a, 0, offset, canvas.width, b - a);
    if (i > 0) pdf.addPage();
    pdf.addImage(slice.toDataURL("image/jpeg", 0.92), "JPEG", 0, 0, pw, ph);
  });
  pdf.save(filename);
}

function PlanScreen({ role, result, answers, onRestart }: { role: Role; result: Result; answers: number[]; onRestart: () => void }) {
  const basePlan = useMemo(() => buildGapPlan(result), [result]);
  const summarize = useServerFn(summarizeGaps);
  const [ai, setAi] = useState<GapSummary[] | null>(null);
  const [aiState, setAiState] = useState<"loading" | "done" | "error">("loading");
  useEffect(() => {
    let alive = true;
    const skills = basePlan.map((p) => {
      const def = role.skills.find((s) => s.name === p.skill.name);
      const misses = role.questions
        .map((q, i) => ({ q, i }))
        .filter(({ q, i }) => q.skill === def?.id && answers[i] !== q.correct)
        .map(({ q, i }) => ({ q: q.text, chose: q.options[answers[i] ?? -1] ?? "بدون إجابة", correct: q.options[q.correct] ?? "" }));
      const { name, score, right, total, cvHits } = p.skill;
      return { name, score, right, total, cvHits, misses };
    });
    summarize({ data: { role: role.title, skills } })
      .then((r) => { if (!alive) return; if (r.items.length) { setAi(r.items); setAiState("done"); } else setAiState("error"); })
      .catch(() => { if (alive) setAiState("error"); });
    return () => { alive = false; };
  }, [basePlan, role, answers, summarize]);
  const plan = basePlan.map((p) => {
    const s = ai?.find((x) => x.name === p.skill.name);
    return s && s.steps.length === 3 ? { ...p, reason: s.reason, steps: s.steps } : p;
  });
  const [open, setOpen] = useState<number | null>(0);
  const [busy, setBusy] = useState(false);
  const printRef = useRef<HTMLDivElement>(null);

  const save = async () => {
    if (!printRef.current) return;
    setBusy(true);
    try { await exportPlanPdf(printRef.current, "wudooh-plan.pdf"); } finally { setBusy(false); }
  };

  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center justify-between">
        <Logo />
        <button onClick={onRestart} className="rounded-full bg-mist px-3 py-1 text-[14px] font-semibold text-primary">فحص وظيفة جديدة</button>
      </div>
      <Stepper active={3} />
      <div>
        <p className="text-[14px] font-semibold leading-[22px] text-primary">خطة مخصصة لك</p>
        <h1 className="font-display text-[32px] font-bold leading-[44px]">خطة سد الفجوات</h1>
        <p className="mt-1 text-muted-foreground">ابدأ بالأولوية القصوى، ثم انتقل للمهارة التالية.</p>
        {aiState === "loading" && <p className="mt-2 text-[14px] leading-[22px] text-primary" role="status">جاري تلخيص خطتك من إجاباتك…</p>}
        {aiState === "error" && <p className="mt-2 text-[14px] leading-[22px] text-muted-foreground">ما قدرنا نجهّز التلخيص الذكي الحين، هذي خطة عامة.</p>}
      </div>
      {plan.map((item, i) => {
        const on = open === i;
        const p = PRIORITY[item.priority];
        return (
          <div key={item.skill.name} className="rounded-2xl bg-card shadow-(--shadow-card)">
            <button onClick={() => setOpen(on ? null : i)} aria-expanded={on}
              className="flex w-full items-center justify-between gap-3 p-5 text-start">
              <div className="min-w-0">
                <span className={`rounded-full px-3 py-0.5 text-[12px] font-semibold ${p.cls}`}>{p.label}</span>
                <h3 className="mt-2 font-display text-[22px] font-bold leading-[32px]">{item.skill.name}</h3>
                <p className="text-[14px] leading-[22px] text-muted-foreground">نسبتك الحالية ٪{ar(item.skill.score)}</p>
              </div>
              <span className={`shrink-0 text-xl text-primary transition ${on ? "rotate-180" : ""}`}>⌄</span>
            </button>
            {on && <div className="border-t px-5 pb-5 pt-4"><PlanDetails item={item} /></div>}
          </div>
        );
      })}
      <button onClick={save} disabled={busy}
        className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#E0E7FF] py-4 text-[16px] font-semibold text-[#2563EB] disabled:opacity-60">
        <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
          <path d="M12 3v12m0 0-4-4m4 4 4-4M4 17v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2" />
        </svg>
        {busy ? "جاري التجهيز…" : "حفظ الخطة كـ PDF"}
      </button>

      {/* Off-screen layout captured into the PDF */}
      <div aria-hidden className="pointer-events-none fixed top-0 -left-[10000px]">
        <div ref={printRef} dir="rtl" className="flex w-[794px] flex-col gap-5 bg-background p-10 text-foreground">
          <img src={logoAsset.url} alt="" className="h-14 w-auto self-start" />
          <div className="rounded-2xl bg-card p-6">
            <p className="text-[14px] text-muted-foreground">المسمى الوظيفي</p>
            <p dir="ltr" className="text-end font-display text-[26px] font-bold">{role.title}</p>
            <p className="mt-3 text-[14px] text-muted-foreground">نسبة الجاهزية العامة</p>
            <p className="font-display text-[32px] font-bold text-primary">٪{ar(result.overall)} — {result.level}</p>
            <div className="mt-4 flex flex-col gap-3">
              {result.skills.map((s) => (
                <div key={s.name}>
                  <div className="flex justify-between text-[14px]"><span>{s.name}</span><span className="font-semibold">٪{ar(s.score)}</span></div>
                  <div className="mt-1 h-2 overflow-hidden rounded-full bg-mist"><div className="h-full rounded-full bg-primary" style={{ width: `${s.score}%` }} /></div>
                </div>
              ))}
            </div>
          </div>
          <h2 className="font-display text-[26px] font-bold">خطة سد الفجوات</h2>
          {plan.map((item) => (
            <div key={item.skill.name} className="rounded-2xl bg-card p-6">
              <span className={`rounded-full px-3 py-0.5 text-[12px] font-semibold ${PRIORITY[item.priority].cls}`}>{PRIORITY[item.priority].label}</span>
              <h3 className="mb-3 mt-2 font-display text-[22px] font-bold">{item.skill.name} — ٪{ar(item.skill.score)}</h3>
              <PlanDetails item={item} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
