export const locales = ["ar", "en"] as const;
export type Locale = (typeof locales)[number];
export type Copy = Record<Locale, string>;
export const t = (ar: string, en: string): Copy => ({ ar, en });

// Only set these values after approval for public use.
export type Contact = {
  label: Copy;
  href: `https://${string}` | `mailto:${string}` | `/${string}.pdf`;
};
export const profile: { displayName?: Copy; contacts: Contact[] } = {
  contacts: [],
};

export const nav = {
  home: t("الرئيسية", "Home"),
  about: t("عني", "About"),
  skills: t("المهارات", "Skills"),
  projects: t("المشاريع", "Projects"),
  experience: t("الخبرات", "Experience"),
  contact: t("التواصل", "Contact"),
};
export type Section = keyof typeof nav;
export const sections = Object.keys(nav) as Section[];

export const content = {
  brand: t("ملفي المهني", "My Portfolio"),
  title: t("الكيمياء الصناعية والمشاريع الرقمية", "Industrial Chemistry & Digital Projects"),
  meta: t(
    "ملف مهني لطالب كيمياء صناعية في جامعة أم القرى. تعرّف على التدريب المخبري ومشاريع الويب والتجارب في استخدام الذكاء الاصطناعي.",
    "Explore the laboratory training, web projects and AI-assisted development practice of an Industrial Chemistry student at Umm Al-Qura University.",
  ),
  catalogMeta: t(
    "تصفّح مشاريع الويب والتطبيقات والنماذج الأولية حسب النوع ومرحلة التطوير، وجرّب مدرب المقابلات.",
    "Browse web projects and prototypes by type and development stage, and try Interview Coach.",
  ),
  skip: t("انتقل إلى المحتوى", "Skip to content"),
  navigation: t("التنقل الرئيسي", "Main navigation"),
  menu: t("فتح القائمة", "Open menu"),
  close: t("إغلاق", "Close"),
  language: t("اللغة", "Language"),
  hello: t("مرحبًا، أنا", profile.displayName ? "Hello, I’m" : "Hello, I’m an"),
  role: t("طالب كيمياء صناعية", "Industrial Chemistry Student"),
  lead: t(
    "أدرس في جامعة أم القرى، وأهتم بتطوير حلول رقمية تجمع بين المعرفة العلمية والذكاء الاصطناعي.",
    "I study at Umm Al-Qura University and explore how AI and scientific knowledge can help me build practical digital tools.",
  ),
  browse: t("استعرض مشاريعي", "Explore my projects"),
  about: t("نبذة عني", "About me"),
  bio: t(
    "أهتم بما يحدث في المختبر وبالأدوات التي تساعدنا على فهم النتائج. أدرس الكيمياء الصناعية في جامعة أم القرى، وأتطلع إلى العمل في المختبرات ومجال الجودة.",
    "I’m interested in what happens in the lab and the tools that help us understand the results. I study Industrial Chemistry at Umm Al-Qura University and hope to work in laboratory testing and quality.",
  ),
  goal: t(
    "أتعلم تطوير الويب بمساعدة الذكاء الاصطناعي، وأطمح إلى استخدام تحليل البيانات في عملي المخبري.",
    "I’m learning to develop websites with AI assistance. My goal is to bring data analysis into my laboratory work.",
  ),
  focus: [
    t("الكيمياء الصناعية", "Industrial chemistry"),
    t("تطوير الويب", "Web development"),
    t("الذكاء الاصطناعي", "Artificial intelligence"),
  ],
  skills: t("المهارات والتعلّم", "Skills & learning"),
  experience: t("الخبرات والتدريب", "Experience & training"),
  unavailable: t("لا توجد حاليًا قنوات تواصل عامة.", "No public contact channels are currently listed."),
  back: t("العودة إلى الأعلى", "Back to top"),
};

type Skill = { title: Copy; context: Copy; detail: Copy };
export const skills: Skill[] = [
  {
    title: content.focus[0],
    context: t("دراسة أكاديمية", "Academic study"),
    detail: t("تخصصي في جامعة أم القرى", "My field of study at Umm Al-Qura University"),
  },
  {
    title: t("الاختبارات المخبرية", "Laboratory testing"),
    context: t("تدريب تعاوني", "Cooperative training"),
    detail: t(
      "اختبارات مواد البناء والتربة والتوثيق",
      "Construction materials, soil testing and documentation",
    ),
  },
  {
    title: t("هندسة الأوامر", "Prompt engineering"),
    context: t("ممارسة عملية", "Project practice"),
    detail: t("صياغة التعليمات لأدوات الذكاء الاصطناعي", "Writing instructions for AI tools"),
  },
  {
    title: t("تصميم الواجهات وتجربة المستخدم", "UI and UX design"),
    context: t("ممارسة عملية", "Project practice"),
    detail: t("تصميم الواجهات وإعداد النماذج الأولية", "Designing interfaces and building prototypes"),
  },
  {
    title: content.focus[1],
    context: t("تعلّم وممارسة", "Learning and practice"),
    detail: t("مفاهيم HTML وCSS وJavaScript وTypeScript", "HTML, CSS, JavaScript and TypeScript concepts"),
  },
  {
    title: t("اللغة الإنجليزية", "English"),
    context: t("تعلّم مستمر", "Ongoing learning"),
    detail: t("أواصل تطوير مهاراتي في اللغة الإنجليزية", "I’m continuing to develop my English skills"),
  },
];

export const experiences = [
  {
    title: t("التدريب التعاوني", "Cooperative training"),
    place: t("مختبرات SRH Labs", "SRH Labs"),
    body: t(
      "يرتبط تدريبي باختبارات مواد البناء والتربة. أهتم بتتبّع خطوات الاختبار وفهم الإجراءات الفنية وكيفية توثيقها.",
      "My training focuses on laboratory tests for construction materials and soil. I’m particularly interested in following technical procedures and documenting each step.",
    ),
  },
  {
    title: t("تطبيقات الذكاء الاصطناعي", "AI-assisted development"),
    place: t("مشاريع شخصية", "Personal projects"),
    body: t(
      "أتدرّب على تحويل فكرة إلى نموذج واجهة أو أداة رقمية، وأستخدم الذكاء الاصطناعي لصياغة المتطلبات وتجربة الأفكار أثناء تعلّم تطوير الويب.",
      "I practice turning ideas into interface prototypes and digital tools. As I learn web development, I use AI to describe requirements and explore different approaches.",
    ),
  },
];
