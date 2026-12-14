import { t, type Copy } from "./profile";

export const categories = {
  tools: t("أدوات تدريبية", "Practice tools"),
  platforms: t("منصات", "Platforms"),
  commerce: t("تجارة إلكترونية", "E-commerce"),
  games: t("ألعاب", "Games"),
};
export const stages = {
  published: t("منشور", "Published"),
  completed: t("مكتمل", "Completed"),
  prototype: t("نموذج أولي", "Prototype"),
  development: t("قيد التطوير", "In development"),
  unverified: t("الحالة غير مؤكدة", "Status unverified"),
};
export type Stage = keyof typeof stages;
export type Category = keyof typeof categories;

type Media = { path: string; alt: Copy; illustration: boolean };
export type Project = {
  id: string;
  title: Copy;
  purpose: Copy;
  description: Copy;
  category: Category;
  status: Stage;
  evidence: Copy;
  image?: Media;
  technologies?: string[];
  demo?: `https://${string}`;
  repository?: `https://${string}`;
  featured?: boolean;
};
const art = (id: string, alt: Copy): Media => ({ path: `/images/${id}.webp`, alt, illustration: true });

export const projects: Project[] = [
  {
    id: "interview-coach",
    title: t("Interview Coach", "Interview Coach"),
    purpose: t(
      "أداة للتدرّب على المقابلات الوظيفية ومراجعة الإجابات.",
      "A tool for practicing job interviews and reviewing answers.",
    ),
    description: t(
      "اختر أسئلة من بنك الأسئلة أو ابدأ مقابلة تجريبية. يمكنك تقييم إجاباتك بنفسك والعودة إلى سجل الجلسات لمتابعة تقدّمك.",
      "Choose questions from the question bank or start a mock interview. Rate your own answers and revisit past sessions to follow your progress.",
    ),
    category: "tools",
    status: "published",
    featured: true,
    evidence: t(
      "الأداة متاحة للتجربة بالعربية والإنجليزية.",
      "The live tool is available in Arabic and English.",
    ),
    demo: "https://moteb879-byte.github.io/interview-coach/",
    image: art("interview-coach", t("ميكروفون وموجات صوتية", "Microphone and audio waves")),
  },
  {
    id: "keytempo",
    title: t("Keytempo", "Keytempo"),
    purpose: t(
      "أداة للتدرّب على سرعة الكتابة بالعربية والإنجليزية.",
      "A typing practice tool for Arabic and English.",
    ),
    description: t(
      "مشروع تدريبي يركّز على الكتابة بلغتين، مع اختلاف اتجاه النص وتوزيع الحروف على لوحة المفاتيح.",
      "A practice project about typing across two languages, each with a different writing direction and keyboard layout.",
    ),
    category: "tools",
    status: "unverified",
    featured: true,
    evidence: t(
      "تدرّبت على هذا المشروع، ولم أتأكد من حالة النسخة الحالية أو نشرها.",
      "I practiced building this tool. The current build and its deployment are unverified.",
    ),
    image: art("keytempo", t("لوحة مفاتيح بإضاءة زرقاء", "Blue backlit keyboard")),
  },
  {
    id: "vayro",
    title: t("VAYRO", "VAYRO"),
    purpose: t(
      "نموذج لمتجر إلكتروني متخصص في الملابس الرجالية.",
      "A prototype for an online menswear store.",
    ),
    description: t(
      "يستكشف التصميم كيفية عرض الملابس الرجالية وتنظيمها ليتصفّح الزائر المنتجات في متجر إلكتروني.",
      "The design explores how to present and organize menswear so visitors can browse an online collection.",
    ),
    category: "commerce",
    status: "prototype",
    featured: true,
    evidence: t(
      "نموذج تصميم للمتجر. لا توجد نسخة منشورة مؤكدة.",
      "A design prototype. A public storefront has not been verified.",
    ),
    image: art("vayro", t("حقيبة تسوّق سوداء بشريط ذهبي", "Black shopping bag with gold ribbon")),
  },
  {
    id: "sawti",
    title: t("صوتي – SAWTI", "SAWTI"),
    purpose: t(
      "تصوّر لمنصة تساعد على تعلّم مهارات النطق.",
      "A platform concept for learning and practicing speech skills.",
    ),
    description: t(
      "يستكشف النموذج كيف يمكن لواجهة رقمية أن تساعد المتعلّم في التدرّب على النطق. الغرض تعليمي فقط ولا يقدّم تشخيصًا أو علاجًا.",
      "The prototype explores how a digital interface could support speech practice. It is an educational concept and provides no diagnosis or clinical care.",
    ),
    category: "platforms",
    status: "prototype",
    featured: true,
    evidence: t(
      "نموذج أولي للتصميم. لا توجد نسخة منشورة مؤكدة.",
      "A design prototype with no verified public release.",
    ),
    image: art("sawti", t("فقاعتا حوار وموجة صوتية", "Speech bubbles and an audio waveform")),
  },
  {
    id: "shortcut-sprint",
    title: t("Shortcut Sprint", "Shortcut Sprint"),
    purpose: t(
      "فكرة لأداة تدرّب المستخدم على اختصارات لوحة المفاتيح.",
      "A concept for practicing keyboard shortcuts.",
    ),
    description: t(
      "تهدف الفكرة إلى مساعدة المتعلّم على تذكّر مجموعات المفاتيح التي تنفّذ الأوامر الشائعة من خلال التكرار.",
      "The idea is to help learners remember the key combinations for common commands through repeated practice.",
    ),
    category: "tools",
    status: "unverified",
    evidence: t(
      "لم تتأكد مرحلة التنفيذ أو إتاحة الأداة للجمهور.",
      "Implementation and public availability are unverified.",
    ),
    image: art("shortcut-sprint", t("مفاتيح اختصار مضيئة", "Glowing shortcut keys")),
  },
  {
    id: "shadow-spark",
    title: t("Shadow Spark", "Shadow Spark"),
    purpose: t("فكرة للعبة منصّات ثنائية الأبعاد.", "A concept for a two-dimensional platform game."),
    description: t(
      "تدور الفكرة حول تحدّي الحركة والقفز من منصّة إلى أخرى في عالم ثنائي الأبعاد.",
      "The concept centers on the challenge of moving and jumping between platforms in a two-dimensional world.",
    ),
    category: "games",
    status: "unverified",
    evidence: t(
      "لم تتأكد حالة التنفيذ أو توفّر نسخة قابلة للعب.",
      "Implementation and the availability of a playable build are unverified.",
    ),
    image: art("shadow-spark", t("منصّة عائمة تعلوها بلّورة زرقاء", "Floating platform with a blue crystal")),
  },
  {
    id: "your-work-now",
    title: t("Your Work Now", "Your Work Now"),
    purpose: t(
      "منصّة مقترحة لعرض الوظائف بالعربية والإنجليزية.",
      "A proposed bilingual job board for Arabic and English readers.",
    ),
    description: t(
      "تتمحور الفكرة حول عرض فرص العمل بلُغتين حتى يتمكّن الباحث عن عمل من قراءة الإعلان باللغة التي يفضّلها.",
      "The idea is to present job listings in two languages so that applicants can read opportunities in their preferred language.",
    ),
    category: "platforms",
    status: "unverified",
    evidence: t(
      "فكرة مشروع لم تتأكد حالة تنفيذها أو نشرها.",
      "A project concept. Implementation and deployment remain unverified.",
    ),
    image: art("your-work-now", t("حقيبة عمل وعدسة بحث", "Briefcase and magnifying glass")),
  },
];

export const gallery = {
  featured: t("أبرز المشاريع", "Featured projects"),
  all: t("جميع المشاريع", "All projects"),
  view: t("عرض جميع المشاريع", "View all projects"),
  type: t("نوع المشروع", "Project type"),
  anyType: t("الكل", "All"),
  stage: t("حالة المشروع", "Project status"),
  anyStage: t("جميع الحالات", "All statuses"),
  details: t("التفاصيل", "Details"),
  demo: t("جرّب المشروع", "Try project"),
  source: t("المستودع", "Repository"),
  art: t("رسم توضيحي", "Illustration"),
  empty: t("لا توجد مشاريع مطابقة لهذه الخيارات.", "No projects match these filters."),
  reset: t("إعادة ضبط الفلاتر", "Reset filters"),
  results: t("عدد النتائج", "Results"),
  back: t("العودة إلى الرئيسية", "Back to home"),
  newTab: t("يفتح في علامة تبويب جديدة", "Opens in a new tab"),
};
