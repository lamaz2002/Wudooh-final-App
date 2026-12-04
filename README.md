# Design Role Compass

PRD: وضوح (MVP)

المشكلة

الخريج يقدّم على وظائف ويحاول يطوّر كل شيء بغض النظر عن حاجة المسمى الوظيفي له، ويعدّل سيرته مرات كثيرة، فيتشتت وما يعرف من وين يبدأ.

المستخدمون

الخريجون الجدد في السعودية، قبل التقديم على عرض وظيفي. أغلبهم عندهم سيرة جاهزة بسبب التدريب التعاوني.

الهدف

الخريج يعرف جاهزيته للمسمى الوظيفي. مؤشر النجاح: الوقت من فتح التطبيق لين النتيجة حوالي ١٠ دقايق.

المزايا (٣ فقط)

	1. 	إدخال البيانات: اختيار مسمى واحد من قائمة ثابتة (UI/UX Designer، UX Researcher، Product Designer، UI Designer) + رفع السيرة PDF فقط.
	2. 	اختبار كشف المستوى: ١٠ أسئلة اختيار من متعدد (نقر فقط)، كل سؤال يقيس مهارة مطلوبة للمسمى المختار. الأسئلة تتغير حسب المسمى.
	3. 	مؤشر الجاهزية: نسبة عامة، تحتها المستوى بالكلمات، وتحتهم نسبة لكل مهارة. المقارنة بين السيرة والإجابات ومهارات المسمى (مأخوذة من إعلانات وظائف حقيقية).

الشاشات بالترتيب

	1. 	الترحيب: شعار وضوح، "أهلاً فيك في وضوح"، شرح قصير، شارة "خطة واضحة • بدون كتابة • نتيجة فورية"، زر "ابدأ التقييم"، وتحته "يستغرق دقيقتين فقط • ١٠ أسئلة سريعة".
	2. 	تحديد الهدف الوظيفي والسيرة: شريط مراحل (١. بياناتك ← ٢. التقييم ← ٣. نتيجتك)، ٤ خيارات مسمى (اختيار واحد)، رفع سيرة PDF فقط، زر "التالي" معطّل لين يختار المسمى ويرفع السيرة.
	3. 	الأسئلة (١٠ أسئلة، سؤال في كل شاشة): شريط تقدم "اختبار الجاهزية العملي ١ من ١٠"، سؤال + ٤ خيارات، زر "التالي" معطّل لين يختار. في السؤال الأخير يصير الزر "اعرض نتيجتي".
	4. 	جاري التحليل: شاشة انتظار قصيرة، "جاري تحليل جاهزيتك…" مع النص "نطابق سيرتك الذاتية وإجاباتك مع متطلبات سوق العمل السعودي لوظيفة [المسمى المختار]".
	5. 	النتيجة: دائرة النسبة العامة، شارة المستوى (مثل "جاهزيتك: جيدة")، عنوان وجملة تلخيص، "تفصيل مهاراتك" بنسبة لكل مهارة، الجملة: "تحليل مبسّط بالقواعد من كلمات سيرتك وإجاباتك، هو مؤشر للتوجيه، مو حكم نهائي"، وزر "فحص وظيفة جديدة" يرجّع لشاشة ٢.

الشكل

	•	اللغة: عربي، RTL، لهجة سعودية بسيطة، تصميم جوال.
	•	الألوان: Cobalt ‏#2563EB (الأساسي والأزرار)، Sky ‏#60A5FA، Mist ‏#E0E7FF (الخلفيات الفاتحة والأشرطة)، Ivory ‏#F4F2ED (خلفية الشاشات)، Charcoal ‏#1F2937 (النص).
	•	الخطوط: Thmanyah Serif Display للعناوين والشعار والرقم الكبير في النتيجة، و IBM Plex Sans Arabic (Google Fonts) للنص. ملفات Thmanyah (woff2) في: https://github.com/lamaz2002/Wudooh-fronts ، حمّلها بـ @font-face من:
	•	https://raw.githubusercontent.com/lamaz2002/Wudooh-fronts/main/thmanyahserifdisplay-Regular.woff2 (وزن 400)
	•	https://raw.githubusercontent.com/lamaz2002/Wudooh-fronts/main/thmanyahserifdisplay-Medium.woff2 (وزن 500)
	•	https://raw.githubusercontent.com/lamaz2002/Wudooh-fronts/main/thmanyahserifdisplay-Bold.woff2 (وزن 700)
	•	المقاسات (جوال): عنوان رئيسي 32/44، عنوان فرعي 22/32، نص 16/26، صغير 14/22.
	•	الأسلوب: بطاقات بيضاء بحواف مدورة وظل خفيف، أزرار Cobalt كاملة العرض، شعار "وضوح" نصي (نقطة الضاد بلون مميز).

خارج النطاق

	•	البحث عن مسمى وظيفي (القائمة ثابتة)
	•	لصق نص السيرة
	•	رفع أو لصق إعلان الوظيفة
	•	خطوات التطوير والدورات
	•	حفظ الخطة
	•	أي شاشة أو ميزة غير المذكورة أعلاه

This project was built with [Lovable](https://lovable.dev).

**Live app**: https://design-role-compass.lovable.app

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/780a9159-8a92-4669-a6e1-653450fcf44d).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
