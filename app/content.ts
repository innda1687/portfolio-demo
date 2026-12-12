/* Тексти головної сторінки трьома мовами. */
import type { Language } from "@/components/LanguageSwitcher";

export const BEHANCE = "https://www.behance.net/dianaluppu";
export const LINKEDIN = "https://www.linkedin.com/in/diana-luppu-190793200/";

export const htmlLang: Record<Language, string> = { en: "en", dk: "da", ua: "uk" };

/* Назви інструментів однакові всіма мовами. */
export const designTools = ["Figma", "Photoshop", "Illustrator", "Adobe Creative Cloud"];
export const aiTools = ["Midjourney", "Claude", "Adobe Firefly", "Magnific AI"];

export const content = {
  en: {
    docTitle: "Diana Luppu — UX/UI & Brand Designer",
    nav: ["Work", "Reviews", "About", "Contact"],
    menu: "Menu",
    langLabel: "Language",
    toDark: "Switch to dark theme",
    toLight: "Switch to light theme",
    emailMe: "Email me",
    seeWork: "See work",
    portraitAlt: "Portrait of Diana Luppu",
    role: "UX/UI & Brand Designer · Denmark · Ukraine",
    title: ["I make complex", "products look"],
    titleAccent: "clear and sell.",
    intro:
      "I work across a wide range of UX/UI design and visual communication projects, translating business requirements into intuitive user experiences and scalable design solutions. I've collaborated closely with Product, Development and QA teams to deliver end-to-end design solutions from initial concepts and user flows to high-fidelity prototypes and final implementation.",
    statusLabel: "Available now",
    statusTitle: ["Open to", "new projects"],
    statusText: "Freelance projects or full-time, remote: UX/UI, marketing design, landing pages and ad creatives.",
    expLabel: "Experience",
    expNum: "7+ yrs",
    expText: "60+ case studies across UX/UI, brand, and marketing, plus 30+ executive presentations.",
    designToolsLabel: "Design Tools",
    aiToolsLabel: "AI Tools",
    workLabel: "01 / Portfolio",
    workTitle: "Selected work",
    workAside: "Projects",
    viewWork: "View",
    workTypes: {
      logo: "Logo design",
      packaging: "Packaging design",
      ecommerce: "E-commerce website redesign",
      dashboard: "Dashboard",
    },
  },
  dk: {
    docTitle: "Diana Luppu — UX/UI- og brand-designer",
    nav: ["Arbejde", "Anbefalinger", "Om mig", "Kontakt"],
    menu: "Menu",
    langLabel: "Sprog",
    toDark: "Skift til mørkt tema",
    toLight: "Skift til lyst tema",
    emailMe: "Skriv til mig",
    seeWork: "Se arbejde",
    portraitAlt: "Portræt af Diana Luppu",
    role: "UX/UI- og brand-designer · Danmark · Ukraine",
    title: ["Jeg gør komplekse", "produkter tydelige"],
    titleAccent: "og salgsklare.",
    intro:
      "Jeg arbejder med en bred vifte af projekter inden for UX/UI-design og visuel kommunikation, hvor jeg omsætter forretningskrav til intuitive brugeroplevelser og skalerbare designløsninger. Jeg har samarbejdet tæt med produkt-, udviklings- og QA-teams om at levere designløsninger hele vejen fra de første koncepter og brugerflows til high-fidelity-prototyper og endelig implementering.",
    statusLabel: "Ledig nu",
    statusTitle: ["Åben for", "nye projekter"],
    statusText: "Freelanceprojekter eller fuldtid, remote: UX/UI, marketingdesign, landingssider og reklamekreativer.",
    expLabel: "Erfaring",
    expNum: "7+ år",
    expText: "60+ casestudier inden for UX/UI, brand og marketing samt 30+ præsentationer for ledelsen.",
    designToolsLabel: "Designværktøjer",
    aiToolsLabel: "AI-værktøjer",
    workLabel: "01 / Portfolio",
    workTitle: "Udvalgte arbejder",
    workAside: "Projekter",
    viewWork: "Se",
    workTypes: {
      logo: "Logodesign",
      packaging: "Emballagedesign",
      ecommerce: "Redesign af webshop",
      dashboard: "Dashboard",
    },
  },
  ua: {
    docTitle: "Діана Луппу — UX/UI- та бренд-дизайнерка",
    nav: ["Роботи", "Відгуки", "Про мене", "Контакти"],
    menu: "Меню",
    langLabel: "Мова",
    toDark: "Увімкнути темну тему",
    toLight: "Увімкнути світлу тему",
    emailMe: "Написати мені",
    seeWork: "Дивитись роботи",
    portraitAlt: "Портрет Діани Луппу",
    role: "UX/UI- та бренд-дизайнерка · Данія · Україна",
    title: ["Роблю складні", "продукти чіткими"],
    titleAccent: "й затребуваними.",
    intro:
      "Працюю з широким спектром проєктів з UX/UI-дизайну та візуальних комунікацій, перетворюючи бізнес-вимоги на інтуїтивний користувацький досвід і масштабовані дизайн-рішення. Тісно співпрацювала з командами Product, розробки та QA, створюючи дизайн-рішення повного циклу: від перших концепцій і користувацьких флоу до hi-fi прототипів і фінальної реалізації.",
    statusLabel: "Доступна зараз",
    statusTitle: ["Відкрита до", "нових проєктів"],
    statusText: "Фріланс-проєкти або фултайм, віддалено: UX/UI, маркетинговий дизайн, лендинги та рекламні креативи.",
    expLabel: "Досвід",
    expNum: "7+ років",
    expText: "60+ кейсів з UX/UI, бренду та маркетингу й понад 30 презентацій для топменеджменту.",
    designToolsLabel: "Інструменти дизайну",
    aiToolsLabel: "AI-інструменти",
    workLabel: "01 / Портфоліо",
    workTitle: "Вибрані роботи",
    workAside: "Проєкти",
    viewWork: "Дивитись",
    workTypes: {
      logo: "Дизайн логотипа",
      packaging: "Дизайн пакування",
      ecommerce: "Редизайн інтернет-магазину",
      dashboard: "Дашборд",
    },
  },
};
