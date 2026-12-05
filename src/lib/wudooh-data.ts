export type RoleId = "uiux" | "uxr" | "product" | "ui";

export type Skill = { id: string; name: string; keywords: string[] };
export type Question = { skill: string; text: string; options: string[]; correct: number };
export type Role = { id: RoleId; title: string; subtitle: string; skills: Skill[]; questions: Question[] };

// Skills per role are distilled from common requirements in real Saudi job ads for each title.
export const ROLES: Role[] = [
  {
    id: "uiux",
    title: "UI/UX Designer",
    subtitle: "تصميم الواجهات وتجربة المستخدم",
    skills: [
      { id: "research", name: "بحث المستخدم", keywords: ["research", "interview", "persona", "بحث", "مقابلة"] },
      { id: "wire", name: "النماذج الأولية", keywords: ["wireframe", "prototype", "figma", "نموذج"] },
      { id: "visual", name: "تصميم الواجهات", keywords: ["ui", "visual", "typography", "color", "واجهات"] },
      { id: "system", name: "أنظمة التصميم", keywords: ["design system", "component", "style guide", "نظام تصميم"] },
    ],
    questions: [
      { skill: "research", text: "وش أفضل طريقة تفهم فيها احتياج المستخدم قبل ما تصمم؟", options: ["أصمم على ذوقي", "مقابلات مع مستخدمين حقيقيين", "أنسخ تطبيق منافس", "أسأل المدير بس"], correct: 1 },
      { skill: "research", text: "الـ Persona هي:", options: ["شعار المنتج", "شخصية تمثل فئة من المستخدمين مبنية على بيانات", "اسم المصمم", "نوع خط"], correct: 1 },
      { skill: "wire", text: "وش الفرق بين الـ Wireframe والـ Prototype؟", options: ["ما فيه فرق", "الـ Wireframe هيكل، والـ Prototype نموذج تفاعلي", "الـ Prototype أبيض وأسود دايم", "الـ Wireframe هو الكود النهائي"], correct: 1 },
      { skill: "wire", text: "متى نسوي Wireframe منخفض الدقة؟", options: ["بداية المشروع لتجربة الأفكار بسرعة", "بعد الإطلاق", "وقت كتابة الكود", "ما نحتاجه أبداً"], correct: 0 },
      { skill: "visual", text: "وش يعني الاتساق (Consistency) في تصميم الواجهات؟", options: ["نفس العناصر تشتغل وتظهر بنفس الطريقة في كل الشاشات", "كل شاشة بتصميم مختلف", "أكبر عدد ألوان", "تغيير الأزرار كل فترة"], correct: 0 },
      { skill: "visual", text: "التسلسل البصري (Visual Hierarchy) يساعد على:", options: ["تزيين الشاشة", "توجيه عين المستخدم للأهم أولاً", "زيادة عدد الصفحات", "تقليل الألوان"], correct: 1 },
      { skill: "visual", text: "أقل نسبة تباين مقبولة للنص العادي حسب WCAG AA؟", options: ["1:1", "2:1", "4.5:1", "10:1"], correct: 2 },
      { skill: "system", text: "وش فايدة نظام التصميم (Design System)؟", options: ["يبطئ الفريق", "مكونات وقواعد موحدة تسرّع الشغل وتوحد الشكل", "للمطورين بس", "بديل عن البحث"], correct: 1 },
      { skill: "system", text: "في Figma، الـ Component يفيدك في:", options: ["إعادة استخدام العنصر وتعديله من مكان واحد", "تصدير PDF", "كتابة الكود", "حذف الطبقات"], correct: 0 },
      { skill: "research", text: "كم مستخدم تقريباً يكفي في جولة اختبار قابلية استخدام نوعية؟", options: ["واحد", "حوالي ٥ يكشفون أغلب المشاكل", "ألف على الأقل", "ما نحتاج، رأي المصمم يكفي"], correct: 1 },
    ],
  },
  {
    id: "uxr",
    title: "UX Researcher",
    subtitle: "بحث وفهم سلوك المستخدم",
    skills: [
      { id: "methods", name: "مناهج البحث", keywords: ["qualitative", "quantitative", "survey", "interview", "استبيان", "مقابلة"] },
      { id: "testing", name: "اختبار قابلية الاستخدام", keywords: ["usability", "testing", "اختبار"] },
      { id: "analysis", name: "تحليل البيانات", keywords: ["analysis", "affinity", "data", "excel", "تحليل"] },
      { id: "comm", name: "عرض النتائج", keywords: ["report", "presentation", "stakeholder", "عرض", "تقرير"] },
    ],
    questions: [
      { skill: "methods", text: "متى تختار البحث النوعي؟", options: ["لما تبي تفهم ليش المستخدم يتصرف كذا", "لما تبي نسبة دقيقة", "ما له فايدة", "بعد الإطلاق بس"], correct: 0 },
      { skill: "methods", text: "وش أفضل سؤال في مقابلة مستخدم؟", options: ["عجبك التصميم صح؟", "علمني عن آخر مرة سويت كذا", "تبي هالميزة؟", "كم تدفع؟"], correct: 1 },
      { skill: "methods", text: "الاستبيان أنسب لـ:", options: ["فهم الدوافع العميقة", "قياس آراء عدد كبير بسرعة", "اختبار النموذج", "رسم الواجهات"], correct: 1 },
      { skill: "testing", text: "كم مستخدم تقريباً يكفي في جولة اختبار قابلية استخدام نوعية؟", options: ["واحد", "حوالي ٥", "ألف", "ما نحتاج"], correct: 1 },
      { skill: "testing", text: "طريقة Think Aloud تعني:", options: ["المستخدم يتكلم بصوت عالي وهو يستخدم المنتج", "الباحث يشرح التصميم", "تسجيل صوتي بعد الجلسة", "نقاش جماعي"], correct: 0 },
      { skill: "testing", text: "أثناء الاختبار المستخدم تعثّر، وش تسوي؟", options: ["أساعده فوراً", "أراقب وأسجل بدون ما أوجهه", "أوقف الجلسة", "أقول له الجواب"], correct: 1 },
      { skill: "analysis", text: "الـ Affinity Mapping يستخدم لـ:", options: ["تجميع الملاحظات في أنماط ومواضيع", "رسم الخرائط", "تصميم الشعار", "حساب الميزانية"], correct: 0 },
      { skill: "analysis", text: "مقياس SUS يقيس:", options: ["سرعة السيرفر", "سهولة الاستخدام المدركة", "عدد التحميلات", "الأرباح"], correct: 1 },
      { skill: "comm", text: "أفضل طريقة تعرض نتائج بحثك للفريق؟", options: ["ملف خام طويل", "أبرز النتائج مع توصيات وأدلة واضحة", "ما أعرضها", "رأيي الشخصي"], correct: 1 },
      { skill: "comm", text: "الـ Stakeholder هو:", options: ["أي شخص له مصلحة أو تأثير في المنتج", "المستخدم النهائي بس", "المنافس", "أداة بحث"], correct: 0 },
    ],
  },
  {
    id: "product",
    title: "Product Designer",
    subtitle: "تصميم المنتج من الفكرة للإطلاق",
    skills: [
      { id: "strategy", name: "التفكير المنتجي", keywords: ["product", "strategy", "roadmap", "kpi", "منتج"] },
      { id: "flows", name: "رحلة المستخدم", keywords: ["journey", "flow", "user flow", "رحلة"] },
      { id: "proto", name: "النماذج الأولية", keywords: ["prototype", "figma", "wireframe", "نموذج"] },
      { id: "collab", name: "التعاون مع الفريق", keywords: ["agile", "scrum", "developer", "handoff", "فريق"] },
    ],
    questions: [
      { skill: "strategy", text: "قبل ما تصمم ميزة جديدة، وش أول سؤال؟", options: ["وش لونها؟", "وش المشكلة اللي تحلها ولمين؟", "كم شاشة؟", "متى الإجازة؟"], correct: 1 },
      { skill: "strategy", text: "الـ KPI هو:", options: ["مؤشر أداء رئيسي لقياس النجاح", "نوع خط", "أداة تصميم", "اسم فريق"], correct: 0 },
      { skill: "strategy", text: "الـ MVP يعني:", options: ["أكبر نسخة ممكنة", "أبسط نسخة تختبر الفكرة مع المستخدمين", "نسخة بدون تصميم", "النسخة النهائية"], correct: 1 },
      { skill: "flows", text: "الـ User Flow يوضح:", options: ["الخطوات اللي يمشيها المستخدم لإنجاز مهمة", "ألوان التطبيق", "كود الصفحة", "الميزانية"], correct: 0 },
      { skill: "flows", text: "Journey Map يركز على:", options: ["مشاعر وتجربة المستخدم عبر كل مراحل التعامل", "الشعار", "السيرفرات", "الأسعار"], correct: 0 },
      { skill: "proto", text: "وش الفرق بين الـ Wireframe والـ Prototype؟", options: ["ما فيه فرق", "الـ Wireframe هيكل، والـ Prototype نموذج تفاعلي", "الـ Prototype هو الكود", "الـ Wireframe ملوّن دايم"], correct: 1 },
      { skill: "proto", text: "ليش نختبر النموذج الأولي قبل البرمجة؟", options: ["نكتشف المشاكل بتكلفة أقل", "عشان نأخر المشروع", "ما له داعي", "للتسويق"], correct: 0 },
      { skill: "collab", text: "الـ Handoff للمطورين لازم يتضمن:", options: ["صورة بس", "مواصفات، حالات العناصر، وتفاعلات واضحة", "رأيك بالكود", "لا شيء"], correct: 1 },
      { skill: "collab", text: "في Scrum، الـ Sprint هو:", options: ["فترة عمل قصيرة بأهداف محددة", "اجتماع سنوي", "أداة تصميم", "نوع اختبار"], correct: 0 },
      { skill: "collab", text: "المطور قال التصميم صعب ينفذ، وش تسوي؟", options: ["أصر عليه", "نتناقش ونلقى حل يوازن التجربة والجهد", "ألغي الميزة", "أتجاهله"], correct: 1 },
    ],
  },
  {
    id: "ui",
    title: "UI Designer",
    subtitle: "التصميم البصري للواجهات",
    skills: [
      { id: "type", name: "الألوان والخطوط", keywords: ["typography", "color", "font", "ألوان", "خطوط"] },
      { id: "layout", name: "التخطيط والشبكات", keywords: ["layout", "grid", "spacing", "responsive"] },
      { id: "system", name: "أنظمة التصميم", keywords: ["design system", "component", "style guide"] },
      { id: "tools", name: "أدوات التصميم", keywords: ["figma", "adobe", "illustrator", "photoshop", "sketch"] },
    ],
    questions: [
      { skill: "type", text: "أقل نسبة تباين مقبولة للنص العادي حسب WCAG AA؟", options: ["1:1", "2:1", "4.5:1", "10:1"], correct: 2 },
      { skill: "type", text: "كم خط (Font family) يفضل تستخدم في واجهة واحدة؟", options: ["خط أو خطين", "خمسة", "عشرة", "كل شاشة خط"], correct: 0 },
      { skill: "type", text: "قاعدة 60-30-10 تخص:", options: ["توزيع الألوان", "عدد الشاشات", "حجم الخط", "سرعة التحميل"], correct: 0 },
      { skill: "layout", text: "نظام الشبكة (Grid) يساعد على:", options: ["ترتيب العناصر ومحاذاتها بشكل متناسق", "تلوين الخلفية", "كتابة النص", "تقليل الصور"], correct: 0 },
      { skill: "layout", text: "نظام المسافات 8pt يعني:", options: ["المسافات مضاعفات ٨", "الخط حجمه ٨", "٨ ألوان", "٨ شاشات"], correct: 0 },
      { skill: "layout", text: "وش أقل حجم مناسب لمنطقة اللمس في الجوال تقريباً؟", options: ["10px", "24px", "44px", "100px"], correct: 2 },
      { skill: "system", text: "وش يعني الاتساق (Consistency) في تصميم الواجهات؟", options: ["نفس العناصر تظهر وتشتغل بنفس الطريقة", "كل شاشة مختلفة", "ألوان كثيرة", "تغيير الأزرار"], correct: 0 },
      { skill: "system", text: "الـ Design Tokens هي:", options: ["قيم موحدة للألوان والمسافات والخطوط", "عملات رقمية", "صور", "كلمات مرور"], correct: 0 },
      { skill: "tools", text: "في Figma، Auto Layout يفيدك في:", options: ["عناصر تتمدد وتترتب تلقائياً حسب المحتوى", "تصدير فيديو", "كتابة كود", "حذف الصفحة"], correct: 0 },
      { skill: "tools", text: "أنسب صيغة لأيقونة تتكبر بدون ما تفقد جودتها؟", options: ["JPG", "SVG", "GIF", "BMP"], correct: 1 },
    ],
  },
];

export type SkillScore = { name: string; score: number; right: number; total: number; cvHits: number };
export type Result = { overall: number; level: string; title: string; summary: string; skills: SkillScore[] };

/** Rule-based: each skill = 70% quiz accuracy + 30% CV keyword coverage. */
export function computeResult(role: Role, answers: number[], cvText: string): Result {
  const cv = cvText.toLowerCase();
  const skills = role.skills.map((s) => {
    const qs = role.questions.map((q, i) => ({ q, i })).filter(({ q }) => q.skill === s.id);
    const right = qs.filter(({ q, i }) => answers[i] === q.correct).length;
    const quiz = qs.length ? right / qs.length : 0;
    const hits = s.keywords.filter((k) => cv.includes(k.toLowerCase())).length;
    const cvScore = Math.min(1, hits / Math.max(1, Math.ceil(s.keywords.length / 2)));
    return { name: s.name, right, total: qs.length, cvHits: hits, score: Math.round((quiz * 0.7 + cvScore * 0.3) * 100) };
  });
  const overall = Math.round(skills.reduce((a, s) => a + s.score, 0) / Math.max(1, skills.length));
  const sorted = [...skills].sort((a, b) => b.score - a.score);
  const best = sorted[0]?.name ?? "";
  const weak = sorted[sorted.length - 1]?.name ?? "";
  let level = "تحتاج تأسيس", title = "بداية الطريق";
  if (overall >= 85) { level = "ممتازة"; title = "أنت جاهز للتقديم"; }
  else if (overall >= 65) { level = "جيدة"; title = "أنت قريب من الجاهزية"; }
  else if (overall >= 45) { level = "متوسطة"; title = "عندك أساس، تحتاج تركيز"; }
  const summary = `مستواك أقوى في ${best}، وتحتاج تقوية في ${weak} قبل التقديم على وظيفة ${role.title}.`;
  return { overall, level, title, summary, skills };
}

export type Resource = { name: string; url: string };
export type PlanItem = { skill: SkillScore; priority: "top" | "next"; reason: string; steps: string[]; resources: Resource[] };

const NN = "https://www.nngroup.com/articles/";
const SATR = { name: "سطر", url: "https://satr.codes" };
const GOOGLE_UX = { name: "كورسيرا (Google UX Design)", url: "https://www.coursera.org/professional-certificates/google-ux-design" };
// Every URL here was checked to load (HTTP 200). Keyed by skill name.
const RESOURCES: Record<string, Resource[]> = {
  "بحث المستخدم": [{ name: "NN/g: الشخصيات (Personas)", url: NN + "persona/" }, { name: "NN/g: اختيار منهج البحث", url: NN + "which-ux-research-methods/" }, GOOGLE_UX],
  "النماذج الأولية": [{ name: "NN/g: Wireflows", url: NN + "wireflows/" }, GOOGLE_UX, { name: "يوتيوب: قناة Figma", url: "https://www.youtube.com/@Figma" }],
  "تصميم الواجهات": [{ name: "NN/g: التسلسل البصري", url: NN + "visual-hierarchy-ux-definition/" }, { name: "W3C: معيار التباين", url: "https://www.w3.org/WAI/WCAG21/Understanding/contrast-minimum.html" }, SATR],
  "أنظمة التصميم": [{ name: "NN/g: أساسيات أنظمة التصميم", url: NN + "design-systems-101/" }, { name: "Material Design 3", url: "https://m3.material.io/" }, SATR],
  "مناهج البحث": [{ name: "NN/g: اختيار منهج البحث", url: NN + "which-ux-research-methods/" }, { name: "NN/g: دليل مناهج البحث", url: NN + "ux-research-cheat-sheet/" }, GOOGLE_UX],
  "اختبار قابلية الاستخدام": [{ name: "NN/g: أساسيات اختبار الاستخدام", url: NN + "usability-testing-101/" }, { name: "NN/g: التفكير بصوت عالي", url: NN + "thinking-aloud-the-1-usability-tool/" }, { name: "NN/g: ليش ٥ مستخدمين يكفون", url: NN + "why-you-only-need-to-test-with-5-users/" }],
  "تحليل البيانات": [{ name: "NN/g: Affinity Diagram", url: NN + "affinity-diagram/" }, { name: "NN/g: دليل مناهج البحث", url: NN + "ux-research-cheat-sheet/" }, SATR],
  "عرض النتائج": [{ name: "NN/g: دليل مناهج البحث", url: NN + "ux-research-cheat-sheet/" }, GOOGLE_UX, SATR],
  "التفكير المنتجي": [{ name: "Atlassian: إدارة المنتج", url: "https://www.atlassian.com/agile/product-management" }, GOOGLE_UX, SATR],
  "رحلة المستخدم": [{ name: "NN/g: خرائط الرحلة", url: NN + "journey-mapping-101/" }, { name: "NN/g: الرحلة مقابل User Flow", url: NN + "user-journeys-vs-user-flows/" }, GOOGLE_UX],
  "التعاون مع الفريق": [{ name: "Atlassian: دليل Scrum", url: "https://www.atlassian.com/agile/scrum" }, { name: "Atlassian: إدارة المنتج", url: "https://www.atlassian.com/agile/product-management" }, SATR],
  "الألوان والخطوط": [{ name: "W3C: معيار التباين", url: "https://www.w3.org/WAI/WCAG21/Understanding/contrast-minimum.html" }, { name: "Material Design 3", url: "https://m3.material.io/" }, SATR],
  "التخطيط والشبكات": [{ name: "NN/g: استخدام الشبكات", url: NN + "using-grids-in-interface-designs/" }, { name: "Material Design 3", url: "https://m3.material.io/" }, SATR],
  "أدوات التصميم": [{ name: "يوتيوب: قناة Figma", url: "https://www.youtube.com/@Figma" }, GOOGLE_UX, SATR],
};

/** The 3 weakest skills, lowest score first; the first is top priority. */
export function buildGapPlan(result: Result): PlanItem[] {
  return [...result.skills]
    .sort((a, b) => a.score - b.score)
    .slice(0, 3)
    .map((s, i) => {
      const quizPart = s.right === 0
        ? `ما جاوبت صح على أي سؤال من أسئلة ${s.name} (٠ من ${s.total.toLocaleString("ar-SA")})`
        : `جاوبت صح على ${s.right.toLocaleString("ar-SA")} من ${s.total.toLocaleString("ar-SA")} أسئلة في ${s.name}`;
      const cvPart = s.cvHits === 0 ? "، وسيرتك ما فيها شي يوضّح خبرتك فيها." : "، وسيرتك تذكرها بشكل بسيط.";
      return {
        skill: s,
        priority: i === 0 ? "top" : "next",
        reason: quizPart + cvPart,
        steps: [
          `تعلّم: ادرس أساسيات ${s.name} من مصدر مجاني ودوّن أهم المفاهيم.`,
          `طبّق: نفّذ مشروع صغير تطبّق فيه ${s.name} على مشكلة حقيقية.`,
          `أثبت: أضف المشروع لملف أعمالك واذكر ${s.name} في سيرتك بنتيجة واضحة.`,
        ],
        resources: RESOURCES[s.name] ?? [SATR, GOOGLE_UX],
      };
    });
}
